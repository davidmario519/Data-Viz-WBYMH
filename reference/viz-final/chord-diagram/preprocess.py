# -*- coding: utf-8 -*-
"""감정 데이터(시간 단위)와 음악 스크로블(태그)을 날짜+시간으로 조인해
감정 계열 x 음악 태그 동시 발생 행렬을 JSON으로 출력한다."""
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

import pandas as pd

BASE = Path(__file__).resolve().parent.parent
EMOTION_CSV = BASE / "result" / "윤기완_emotion_data.csv"
MUSIC_CSV = BASE / "result" / "윤기완_music_data.csv"
OUT_JS = Path(__file__).resolve().parent / "data.js"

# ── 감정 라벨 → 6개 계열 매핑 ─────────────────────────────
EMOTION_GROUPS = {
    "평온·안정": [
        "평안함", "평안한", "평온함", "평온한", "편안함", "편안한", "안정된",
        "긴장이 풀린", "한숨 돌린", "한숨돌린", "후련한", "개운함", "개운한",
        "산뜻한", "회복한", "감사한",
    ],
    "활기·기쁨": [
        "행복한", "즐거운", "신나는", "흥미진진한", "흥미로운", "기대하는",
        "힘이나는", "배가 부른",
    ],
    "몰입·영감": [
        "집중하는", "집중한", "영감이 찬", "영감에 찬", "영감이 넘치는",
    ],
    "피로·소진": [
        "피곤함", "피곤한", "지친", "기빨린", "힘든", "힘듣", "찌뿌둥한",
        "나른한", "멍한", "몽롱함", "몽롱한", "더부룩한", "지루한",
    ],
    "긴장·불안": [
        "긴장함", "긴장된", "긴장되는", "긴장하는", "긴장한", "초조한",
        "조급한", "급한", "심란한",
    ],
    "답답·고뇌": ["막막한", "답답한", "고뇌하는"],
}
LABEL_TO_GROUP = {lbl: g for g, lbls in EMOTION_GROUPS.items() for lbl in lbls}

# 무드/장르로 의미 있는 태그만 통과시키는 화이트리스트형 정규화.
# (아티스트명·잡태그 제외) 동의어는 하나로 합친다.
TAG_NORMALIZE = {
    "chillout": "chill", "chill": "chill",
    "mellow": "chill",
    "ambient": "ambient", "dark ambient": "ambient", "ambient pop": "ambient",
    "tribal ambient": "ambient",
    "jazz": "jazz", "smooth jazz": "jazz", "nu jazz": "jazz",
    "vocal jazz": "jazz", "jazz-vocal": "jazz", "jazz vocal": "jazz",
    "jazz hop": "jazz hop", "instrumental hip-hop": "jazz hop",
    "soul": "soul", "chicano soul": "soul",
    "rnb": "rnb", "krnb": "rnb", "french rnb": "rnb",
    "electronic": "electronic", "electronica": "electronic", "idm": "electronic",
    "indie": "indie", "indie rock": "indie", "indie folk": "indie",
    "indie pop": "indie", "bedroom pop": "indie",
    "rock": "rock", "alternative rock": "rock", "alternative": "rock",
    "art pop": "art pop", "avantgarde pop": "art pop", "chamber folk": "art pop",
    "dream pop": "shoegaze", "shoegaze": "shoegaze", "lo-fi": "shoegaze",
    "soundtrack": "soundtrack", "video game music": "soundtrack",
    "vgm": "soundtrack", "ost": "soundtrack", "anime": "soundtrack",
    "video game": "soundtrack", "indie game": "soundtrack",
    "melancholy": "melancholy", "-melancholic-": "melancholy", "sad": "melancholy",
    "melancholic": "melancholy",
    "beautiful": "beautiful",
    "experimental": "experimental",
    "hip-hop": "hip-hop", "hip hop": "hip-hop", "trip-hop": "hip-hop",
    "k-rap": "hip-hop", "rap": "hip-hop", "trap": "hip-hop",
    "southern hip hop": "hip-hop", "cloud rap": "hip-hop",
    "hardcore hip hop": "hip-hop", "experimental hip hop": "hip-hop",
    "gangsta rap": "hip-hop", "melodic rap": "hip-hop", "rage rap": "hip-hop",
    "plugg": "hip-hop",
    "hyperpop": "hyperpop", "lofi": "shoegaze", "kpop": "pop", "punk": "rock",
    "instrumental": "instrumental",
    "classical": "classical", "modern classical": "classical",
    "pop": "pop", "j-pop": "pop", "k-pop": "pop",
    "folk": "folk", "folktronica": "folk",
    "house": "house", "deep house": "house",
    "new age": "new age",
    "romantic": "romantic", "love songs": "romantic", "love": "romantic",
    "sexy": "romantic", "yearning": "romantic",
    "funk": "funk", "disco": "funk",
    "math rock": "math rock", "post rock": "math rock", "post-rock": "math rock",
    "emo": "emo", "noise": "noise",
}


def load_emotions() -> pd.DataFrame:
    df = pd.read_csv(EMOTION_CSV)
    df["Emotion"] = df["Emotion"].str.strip()
    df["group"] = df["Emotion"].map(LABEL_TO_GROUP)
    unmapped = df.loc[df["group"].isna(), "Emotion"].unique().tolist()
    if unmapped:
        print("[warn] unmapped emotions:", unmapped)
    df = df.dropna(subset=["group"])
    df["hour"] = df["Hour"].str.replace("시", "", regex=False).astype(int)
    # "05-19" → "2026-05-19"
    df["date"] = "2026-" + df["Date"]
    df["key"] = df["date"] + " " + df["hour"].astype(str).str.zfill(2)
    return df


def load_music() -> pd.DataFrame:
    df = pd.read_csv(MUSIC_CSV)
    ts = pd.to_datetime(df["played_at_kst"])
    df["key"] = ts.dt.strftime("%Y-%m-%d %H")
    df["tags"] = df["tags"].fillna("")
    return df


def normalize_tags(raw: str) -> set:
    out = set()
    for t in raw.split(","):
        t = t.strip().lower()
        if t in TAG_NORMALIZE:
            out.add(TAG_NORMALIZE[t])
    return out


def main():
    emo = load_emotions()
    mus = load_music()

    plays_by_key = defaultdict(list)
    for _, row in mus.iterrows():
        plays_by_key[row["key"]].append(row)

    co = Counter()          # (group, tag) -> count
    group_totals = Counter()
    tag_totals = Counter()
    matched_hours = 0
    example_tracks = defaultdict(Counter)  # (group, tag) -> track counter

    for _, e in emo.iterrows():
        plays = plays_by_key.get(e["key"], [])
        if not plays:
            continue
        matched_hours += 1
        for p in plays:
            tags = normalize_tags(p["tags"])
            for t in tags:
                co[(e["group"], t)] += 1
                group_totals[e["group"]] += 1
                tag_totals[t] += 1
                example_tracks[(e["group"], t)][f'{p["track"]} — {p["artist"]}'] += 1

    print(f"감정 기록 {len(emo)}건 중 같은 시간대에 음악이 있던 시간: {matched_hours}건")
    print("\n태그 상위:", tag_totals.most_common(25))

    TOP_N_TAGS = 14
    top_tags = [t for t, _ in tag_totals.most_common(TOP_N_TAGS)]
    groups = [g for g in EMOTION_GROUPS if group_totals[g] > 0]

    matrix = [[co.get((g, t), 0) for t in top_tags] for g in groups]

    examples = {}
    for gi, g in enumerate(groups):
        for ti, t in enumerate(top_tags):
            if co.get((g, t), 0) > 0:
                examples[f"{gi}-{ti}"] = [
                    name for name, _ in example_tracks[(g, t)].most_common(3)
                ]

    data = {
        "emotions": groups,
        "tags": top_tags,
        "matrix": matrix,
        "examples": examples,
    }
    OUT_JS.write_text(
        "const CHORD_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"\nwrote {OUT_JS}")
    print("groups:", {g: group_totals[g] for g in groups})


if __name__ == "__main__":
    main()
