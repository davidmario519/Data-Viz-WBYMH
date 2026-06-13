# -*- coding: utf-8 -*-
"""4인 비교 코드 다이어그램 전처리.
chord-diagram/src 의 4명(emotion, music)을 동일 파이프라인으로 처리해
'공통 태그 축' 위의 사용자별 동시 발생 행렬을 data.js 로 출력한다.
감정 6계열·태그 정규화는 chord-diagram 과 동일 + 3인의 신규 라벨 매핑 추가."""
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

import pandas as pd

SRC = Path(__file__).resolve().parent.parent / "chord-diagram" / "src"
OUT_JS = Path(__file__).resolve().parent / "data.js"
USERS = ["윤기완", "이승재", "이승주", "정태연"]

EMOTION_GROUPS = {
    "평온·안정": [
        "평안함", "평안한", "평온함", "평온한", "편안함", "편안한", "안정된",
        "긴장이 풀린", "한숨 돌린", "한숨돌린", "후련한", "개운함", "개운한",
        "산뜻한", "회복한", "감사한",
        # 신규(이승재·이승주·정태연)
        "만족한", "만족함", "상쾌한", "상쾌함", "차분한", "후련함", "안도하는",
        "회복함", "해방감",
    ],
    "활기·기쁨": [
        "행복한", "즐거운", "신나는", "흥미진진한", "흥미로운", "기대하는",
        "힘이나는", "배가 부른",
        "보람찬", "설렘", "즐거움", "행복함", "활기찬", "활력있는", "웃긴",
        "재밌는", "재밌음", "기쁜", "뿌듯한",
    ],
    "몰입·영감": [
        "집중하는", "집중한", "영감이 찬", "영감에 찬", "영감이 넘치는",
        "의욕적인",
    ],
    "피로·소진": [
        "피곤함", "피곤한", "지친", "기빨린", "힘든", "힘듣", "찌뿌둥한",
        "나른한", "멍한", "몽롱함", "몽롱한", "더부룩한", "지루한",
        "동기 없는", "매우지친", "지루함", "지치는", "피로", "나른함",
        "무기력함", "졸림", "지침", "피로함", "굉장히 지친", "의욕없는",
    ],
    "긴장·불안": [
        "긴장함", "긴장된", "긴장되는", "긴장하는", "긴장한", "초조한",
        "조급한", "급한", "심란한",
        "짜증남", "짜증나는", "걱정되는", "긴박한", "개빡치는", "긴장감",
        "마음급함", "불안한", "스트레스 받는",
    ],
    "답답·고뇌": [
        "막막한", "답답한", "고뇌하는",
        "고민되는", "막막함", "방향을 잃은", "고통스러운", "자책하는", "우울한",
    ],
}
GROUP_NAMES = list(EMOTION_GROUPS)
LABEL_TO_GROUP = {lbl: g for g, lbls in EMOTION_GROUPS.items() for lbl in lbls}

TAG_NORMALIZE = {
    "chillout": "chill", "chill": "chill",
    "mellow": "chill",
    "ambient": "ambient", "dark ambient": "ambient", "ambient pop": "ambient",
    "tribal ambient": "ambient",
    "jazz": "jazz", "smooth jazz": "jazz", "nu jazz": "jazz",
    "vocal jazz": "jazz", "jazz-vocal": "jazz", "jazz vocal": "jazz",
    "jazz hop": "jazz hop", "instrumental hip-hop": "jazz hop",
    "soul": "soul", "chicano soul": "soul", "pop soul": "soul",
    "rnb": "rnb", "krnb": "rnb", "french rnb": "rnb", "r&b": "rnb",
    "electronic": "electronic", "electronica": "electronic", "idm": "electronic",
    "indie": "indie", "indie rock": "indie", "indie folk": "indie",
    "indie pop": "indie", "bedroom pop": "indie", "k-indie": "indie",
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
    "plugg": "hip-hop", "old school hip hop": "hip-hop", "korean hip-hop": "hip-hop",
    "hyperpop": "hyperpop", "lofi": "shoegaze", "kpop": "pop", "punk": "rock",
    "instrumental": "instrumental",
    "classical": "classical", "modern classical": "classical",
    "pop": "pop", "j-pop": "pop", "k-pop": "pop", "city pop": "pop",
    "folk": "folk", "folktronica": "folk",
    "house": "house", "deep house": "house", "tech house": "house",
    "new age": "new age",
    "romantic": "romantic", "love songs": "romantic", "love": "romantic",
    "sexy": "romantic", "yearning": "romantic",
    "funk": "funk", "disco": "funk", "electro-funk": "funk",
    "math rock": "math rock", "post rock": "math rock", "post-rock": "math rock",
    "emo": "emo", "noise": "noise",
    "dance": "dance", "edm": "dance", "club dance": "dance",
    "energetic": "energetic", "groovy": "groovy",
}

TOP_N_TAGS = 14


def parse_date(s: str) -> str:
    """'05-19' 또는 '05월 19일' → '2026-05-19'"""
    s = str(s).strip()
    m = re.match(r"(\d{1,2})월\s*(\d{1,2})일", s)
    if m:
        return f"2026-{int(m.group(1)):02d}-{int(m.group(2)):02d}"
    m = re.match(r"(\d{1,2})-(\d{1,2})", s)
    if m:
        return f"2026-{int(m.group(1)):02d}-{int(m.group(2)):02d}"
    raise ValueError(f"unknown date format: {s}")


def normalize_tags(raw) -> set:
    out = set()
    for t in str(raw).split(","):
        t = t.strip().lower()
        if t in TAG_NORMALIZE:
            out.add(TAG_NORMALIZE[t])
    return out


def load_user(name: str):
    emo = pd.read_csv(SRC / f"{name}_emotion.csv", encoding="utf-8-sig")
    emo = emo.dropna(subset=["Emotion", "Date", "Hour"])
    emo["Emotion"] = emo["Emotion"].str.strip()
    unmapped = sorted(set(emo["Emotion"]) - set(LABEL_TO_GROUP))
    if unmapped:
        print(f"[warn] {name} 미매핑 감정 → 제외:", unmapped)
    emo = emo[emo["Emotion"].isin(LABEL_TO_GROUP)]
    emo["key"] = emo["Date"].map(parse_date) + " " + (
        emo["Hour"].str.replace("시", "", regex=False).astype(int).map("{:02d}".format)
    )
    emo["group"] = emo["Emotion"].map(LABEL_TO_GROUP)

    mus = pd.read_csv(SRC / f"{name}_music.csv", encoding="utf-8-sig")
    ts = pd.to_datetime(mus["played_at_kst"])
    mus["key"] = ts.dt.strftime("%Y-%m-%d %H")
    return emo, mus


def main():
    per_user = {}
    global_tag_count = Counter()

    for name in USERS:
        emo, mus = load_user(name)
        plays = defaultdict(list)
        for _, r in mus.iterrows():
            plays[r["key"]].append(r)

        co = Counter()
        examples = defaultdict(Counter)
        matched = 0
        for _, e in emo.iterrows():
            rows = plays.get(e["key"], [])
            if rows:
                matched += 1
            for r in rows:
                for t in normalize_tags(r["tags"]):
                    co[(e["group"], t)] += 1
                    global_tag_count[t] += 1
                    examples[(e["group"], t)][f'{r["track"]} — {r["artist"]}'] += 1
        per_user[name] = {
            "co": co, "examples": examples,
            "emotionHours": len(emo), "matchedHours": matched,
            "playCount": len(mus),
        }
        print(f"{name}: 감정 {len(emo)}건, 청취 {len(mus)}곡, 매칭 {matched}시간")

    # 공통 태그 축: 4인 합산 상위 N
    tags = [t for t, _ in global_tag_count.most_common(TOP_N_TAGS)]
    print("\n공통 태그 축:", tags)

    out = {"users": USERS, "emotions": GROUP_NAMES, "tags": tags,
           "matrices": {}, "examples": {}, "stats": {}}
    for name in USERS:
        u = per_user[name]
        M = [[u["co"].get((g, t), 0) for t in tags] for g in GROUP_NAMES]
        out["matrices"][name] = M
        total = sum(map(sum, M))
        covered = total / max(sum(u["co"].values()), 1)
        out["stats"][name] = {
            "emotionHours": u["emotionHours"], "matchedHours": u["matchedHours"],
            "playCount": u["playCount"], "total": total,
        }
        print(f"{name}: 행렬 합 {total}, 공통 태그 커버리지 {covered:.0%}")
        ex = {}
        for gi, g in enumerate(GROUP_NAMES):
            for ti, t in enumerate(tags):
                if u["co"].get((g, t), 0) > 0:
                    ex[f"{gi}-{ti}"] = [s for s, _ in u["examples"][(g, t)].most_common(2)]
        out["examples"][name] = ex

    OUT_JS.write_text(
        "const CMP_DATA = " + json.dumps(out, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    print(f"\nwrote {OUT_JS}")


if __name__ == "__main__":
    main()
