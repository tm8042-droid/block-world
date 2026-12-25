# -*- coding: utf-8 -*-
"""월드 오브 블록크래프트 - 보스 음성 녹음 도구 (v460)
speech.platform.bing.com 에서 한국어 음성을 받아 bossvoice.js 를 만듭니다.
중간에 끊겨도 다시 실행하면 이어서 받습니다. (받은 음성은 voice_cache 폴더)"""
import asyncio, base64, hashlib, json, os, sys

VOICES = {"I": "ko-KR-InJoonNeural", "S": "ko-KR-SunHiNeural", "H": "ko-KR-HyunsuMultilingualNeural"}
# 보스: [목소리, 빠르기 %, 높이 Hz]
BOSS = {
    "orcking": ["I", 2, -22],
    "magmalord": ["I", -8, -32],
    "abyss": ["H", -6, -28],
    "vdragon": ["I", -14, -38],
    "kraken": ["I", -16, -40],
    "sandworm": ["I", -6, -36],
    "nagaq": ["S", 2, -6],
    "hhanzo": ["H", 6, -8],
    "mumb": ["H", -10, -16],
    "bdrg": ["I", -10, -34],
    "btiger": ["I", 0, -26],
    "sgsh": ["H", -10, -24],
    "p3gi": ["I", -18, -40],
    "nox": ["H", -8, -22]
}
# [보스, 종류, 대사]
LINES = [
["orcking", "skill", "천둥 심판!"],
["orcking", "skill", "벼락이여, 내리쳐라!"],
["orcking", "skill", "폭풍 토템, 일어나라!"],
["orcking", "skill", "부서져라!"],
["orcking", "skill", "이게 족장의 힘이다!"],
["orcking", "skill", "뇌신의 폭풍!"],
["orcking", "skill", "대지 가르기!"],
["orcking", "skill", "폭풍탄, 받아라!"],
["orcking", "talk", "겨우 그 정도냐? 간지럽지도 않다!"],
["orcking", "talk", "하늘의 번개가 전부 내 편이다!"],
["orcking", "talk", "도망칠 곳은 없다. 이 섬은 내 땅이다!"],
["orcking", "talk", "크하하! 어떠냐, 번개 맛이!"],
["orcking", "talk", "제법이구나. 이제부터가 진짜다!"],
["orcking", "talk", "이 몸이… 이런 꼬마에게 밀리다니!"],
["orcking", "talk", "크하하하! 잠이나 다시 자야겠군!"],
["orcking", "die", "크으윽… 폭풍이… 잦아드는구나… 네가 이겼다, 용사여…"],
["orcking", "talk", "크아아… 누가 내 낮잠을 방해하느냐! 내 경비병들을 쓰러뜨린 놈, 번개로 태워 주마!"],
["magmalord", "skill", "화산 망치!"],
["magmalord", "skill", "용암 내려찍기!"],
["magmalord", "skill", "불타는 유성!"],
["magmalord", "skill", "불의 정령들이여, 나와라!"],
["magmalord", "skill", "용암 망치!"],
["magmalord", "skill", "화염 폭발!"],
["magmalord", "skill", "불기둥, 솟아올라라!"],
["magmalord", "skill", "용암탄 발사!"],
["magmalord", "talk", "뜨거우냐? 아직 시작도 안 했다!"],
["magmalord", "talk", "내 화산에서 살아 나간 자는 없다!"],
["magmalord", "talk", "발밑을 조심해라. 전부 용암이다!"],
["magmalord", "talk", "하하하! 활활 타오르는구나!"],
["magmalord", "talk", "내 심장이 끓어오른다! 더 뜨겁게 해 주마!"],
["magmalord", "talk", "불꽃이… 꺼져 간다고? 그럴 리 없다!"],
["magmalord", "talk", "재가 되어 사라져라!"],
["magmalord", "die", "나의 불꽃이… 식어 간다… 화산이여… 이제 잠들어라…"],
["magmalord", "talk", "누가 감히 나의 용암 왕좌를 어지럽히는가! 불타 사라져라!"],
["magmalord", "talk", "물러서라! 내 망치는 멀리까지 닿는다!"],
["abyss", "skill", "심연의 광선!"],
["abyss", "skill", "어둠이여, 꿰뚫어라!"],
["abyss", "skill", "그림자 돌진!"],
["abyss", "skill", "베어 주마!"],
["abyss", "skill", "심연의 의식을 시작하겠다!"],
["abyss", "skill", "다시 상대해 주마!"],
["abyss", "skill", "쌍도끼 난무!"],
["abyss", "skill", "추적하는 별!"],
["abyss", "skill", "심연의 파동!"],
["abyss", "talk", "두려우냐? 그 두려움이 나를 강하게 한다."],
["abyss", "talk", "빛은 언젠가 꺼진다. 어둠은 영원하지."],
["abyss", "talk", "발버둥 쳐 봐라. 심연은 깊고도 깊다."],
["abyss", "talk", "달콤하군, 너의 절망이."],
["abyss", "talk", "좋다. 심연의 진짜 힘을 보여 주마."],
["abyss", "talk", "내가… 필멸자 따위에게 밀린다고?"],
["abyss", "talk", "네 영혼은 이제 어둠의 것이다."],
["abyss", "die", "말도 안 돼… 심연이… 빛에… 삼켜지다니…"],
["abyss", "talk", "…감히 심연에 발을 들였는가, 필멸자여…"],
["abyss", "talk", "크… 크크… 이걸로 끝났다고 생각하느냐…"],
["abyss", "talk", "균열은 이미 열렸다… 「시간의 탑」이 뒤틀린 이상, 네놈들은 결코 막을 수 없다…!"],
["vdragon", "skill", "공허의 숨결!"],
["vdragon", "skill", "공허 돌격!"],
["vdragon", "skill", "하늘에서 덮쳐 주마!"],
["vdragon", "skill", "다시 하늘로!"],
["vdragon", "skill", "용의 발톱!"],
["vdragon", "talk", "작은 인간이여… 공허의 하늘에 온 것을 후회하게 해 주마."],
["vdragon", "talk", "하늘을 나는 나를 막을 수 있겠느냐!"],
["vdragon", "talk", "공허 속에서는 비명도 들리지 않는다."],
["vdragon", "talk", "천 년을 산 나에게 덤비다니, 우습구나."],
["vdragon", "talk", "비늘 하나 없는 약한 몸이구나!"],
["vdragon", "talk", "내 비늘에 상처를 내다니! 용서하지 않겠다!"],
["vdragon", "talk", "이럴 수가… 날개에 힘이 빠진다…!"],
["vdragon", "talk", "공허 속으로… 사라져라."],
["vdragon", "die", "천 년의 하늘이… 저물어 가는구나… 훌륭했다, 작은 용사여…"],
["kraken", "skill", "심해의 촉수!"],
["kraken", "skill", "휘감아 주마!"],
["kraken", "skill", "촉수 후려치기!"],
["kraken", "talk", "누가… 깊은 바다의 잠을… 깨우느냐…"],
["kraken", "talk", "바다 밑으로… 끌고 가 주마…"],
["kraken", "talk", "파도도 물살도… 모두 내 것이다!"],
["kraken", "talk", "헤엄쳐 보아라… 어디까지 갈 수 있을까…"],
["kraken", "talk", "꾸르륵… 짭짤하구나!"],
["kraken", "talk", "바다가… 분노한다!"],
["kraken", "talk", "내 다리가… 내 촉수가…!"],
["kraken", "talk", "깊은 바다에서… 영원히 잠들어라…"],
["kraken", "die", "꾸르르륵… 나는… 다시… 깊은 곳으로…"],
["sandworm", "skill", "모래 이빨!"],
["sandworm", "skill", "사막 박치기!"],
["sandworm", "skill", "산성 침 뱉기!"],
["sandworm", "talk", "쉬이익… 내 사막을 밟은 게 누구냐!"],
["sandworm", "talk", "모래 밑에서… 네 발소리가 들린다…"],
["sandworm", "talk", "배고프다… 아주 배고프다!"],
["sandworm", "talk", "쉬익! 맛있는 냄새가 난다!"],
["sandworm", "talk", "모래여, 휘몰아쳐라!"],
["sandworm", "talk", "쉬이익…! 땅속으로… 숨어야 해!"],
["sandworm", "talk", "모래 속에… 묻혀라!"],
["sandworm", "die", "쉬이이… 모래로… 돌아간다…"],
["nagaq", "skill", "황금 작살!"],
["nagaq", "skill", "바다의 소용돌이!"],
["nagaq", "skill", "해일 돌진!"],
["nagaq", "skill", "여왕의 삼지창!"],
["nagaq", "skill", "꿰뚫어 주마!"],
["nagaq", "skill", "삼지창 찌르기!"],
["nagaq", "talk", "물속에서 나를 이길 수 있을 것 같으냐?"],
["nagaq", "talk", "파도가 내 노래에 맞춰 춤추는구나!"],
["nagaq", "talk", "숨이 차지 않느냐, 가엾은 인간아?"],
["nagaq", "talk", "호호호! 그 정도로 버티겠느냐?"],
["nagaq", "talk", "감히 여왕의 몸에 상처를! 바다의 분노를 보여 주마!"],
["nagaq", "talk", "안 돼… 내 왕국이… 무너지다니!"],
["nagaq", "talk", "바다의 거품이 되어 사라지거라!"],
["nagaq", "die", "나의 바다여… 나의 노래가… 여기서 끝나는구나…"],
["nagaq", "talk", "감히 나의 바다 왕국에 발을 들이다니… 내 삼지창이 너를 심해로 끌고 가리라!"],
["hhanzo", "skill", "그림자 수리검!"],
["hhanzo", "skill", "수리검 삼연발!"],
["hhanzo", "skill", "일섬!"],
["hhanzo", "skill", "그림자 베기!"],
["hhanzo", "talk", "명령을… 따른다…"],
["hhanzo", "talk", "그림자에게는… 마음이 없다…"],
["hhanzo", "talk", "…느리다."],
["hhanzo", "talk", "이 목소리는… 누구지… 머릿속이…!"],
["hhanzo", "talk", "…임무 완료."],
["hhanzo", "die", "크윽… 몸이… 말을 듣지 않는다…"],
["hhanzo", "talk", "그림자 분신술!"],
["hhanzo", "talk", "크윽… 머리가… 깨질 것 같다…"],
["hhanzo", "talk", "…명령을… 따른다… 신수의 힘을 가진 자는… 벤다…"],
["hhanzo", "talk", "…크윽, 졌다. 칼을 거두마. 그 실력이라면… 내 이야기를 들어 줄 수 있겠지."],
["mumb", "skill", "시간 가속!"],
["mumb", "skill", "시간 붕괴!"],
["mumb", "skill", "시간의 화살!"],
["mumb", "skill", "멈춰라, 얼음 구슬!"],
["mumb", "skill", "떨어져라, 멈춘 모래시계!"],
["mumb", "talk", "째깍, 째깍… 네 시간이 줄어드는구나."],
["mumb", "talk", "멈춘 시간은 아름답다. 아무도 늙지 않고, 아무도 떠나지 않지."],
["mumb", "talk", "서두르지 마라. 곧 영원히 쉬게 될 테니."],
["mumb", "talk", "시간에 발이 묶였구나."],
["mumb", "talk", "네 시간은… 여기서 멈춘다."],
["mumb", "talk", "늦었다! 현무의 시간은 이제 영원히 멈춘다! 흐르는 시간 따위… 모두 얼려 주마!"],
["mumb", "talk", "멈춰라… 멈춰라! 시간이여, 내 앞에서 무릎 꿇어라!"],
["mumb", "talk", "거울 분신!"],
["mumb", "talk", "왜… 왜 멈추지 않는 거지? 흐르는 시간은 모든 걸 빼앗아 갈 뿐인데!"],
["mumb", "talk", "크윽… 아직이다… 시간을 멈춰야 해…!"],
["bdrg", "skill", "어둠의 비!"],
["bdrg", "skill", "흑룡 강하!"],
["bdrg", "skill", "흑염구!"],
["bdrg", "skill", "검은 불꽃을 받아라!"],
["bdrg", "skill", "어둠의 송곳니!"],
["bdrg", "skill", "꼬리 휘두르기!"],
["bdrg", "talk", "이 탑의 시간은 모두 내 것이다!"],
["bdrg", "talk", "어둠 속에서 길을 잃어라!"],
["bdrg", "talk", "신수의 힘으로도 나를 막을 수는 없다!"],
["bdrg", "talk", "하찮은 인간이여, 무릎을 꿇어라!"],
["bdrg", "talk", "이 빛은 무엇이냐… 내 어둠이 흔들린다!"],
["bdrg", "talk", "두 세계 모두… 어둠에 잠기리라."],
["bdrg", "talk", "또 왔느냐… 이번에야말로 너희 모두를 어둠 속에 삼키리라!"],
["bdrg", "talk", "청룡의 여의주와 백호의 가호를 들고 여기까지 왔느냐, 작은 인간이여. 하지만 늦었다. 이 탑의 뒤틀린 시간은 이미 나의 것이다!"],
["bdrg", "talk", "두 세계는 곧 영원한 어둠에 잠기리라… 나의 그림자여, 일어나라!"],
["bdrg", "talk", "크하하! 베어라, 한조! 네가 그토록 지키고 싶던 바로 이 힘으로!"],
["bdrg", "talk", "일어나라, 한조! 아직 끝나지 않았다!"],
["bdrg", "talk", "크윽… 백호의 빛이라니! 그만둬라!!"],
["bdrg", "talk", "배신자 놈… 좋다. 모두 함께 어둠 속에 묻어 주마!!"],
["bdrg", "talk", "어둠이여, 비처럼 쏟아져라!"],
["bdrg", "talk", "인간 따위가…! 감히 나에게 상처를 내다니! 어둠이여, 더욱 거세게 몰아쳐라!"],
["bdrg", "talk", "무엇을 망설이느냐, 한조! 네 칼은 이제 나의 것이다!"],
["bdrg", "talk", "크아아아… 이, 이 빛은…!"],
["btiger", "skill", "백호 돌진!"],
["btiger", "skill", "산을 가르는 발톱!"],
["btiger", "skill", "맹호의 이빨!"],
["btiger", "talk", "이 산의 주인은 나다. 네 용기를 시험해 보겠다!"],
["btiger", "talk", "물러서지 않는구나. 마음에 든다!"],
["btiger", "talk", "바람보다 빠른 나를 따라올 수 있겠느냐!"],
["btiger", "talk", "그 정도로는 산의 주인이 될 수 없다!"],
["btiger", "talk", "좋다! 이제 나도 진심으로 상대해 주마!"],
["btiger", "talk", "더 강해져서 다시 오너라."],
["btiger", "die", "훌륭하다… 네 용기를… 인정하마…"],
["sgsh", "skill", "그림자 할퀴기!"],
["sgsh", "skill", "슬픔의 손아귀!"],
["sgsh", "talk", "이 아이의 슬픔은 내 것이다. 넘겨줄 수 없다!"],
["sgsh", "talk", "외로움은 참 달콤하지…"],
["sgsh", "talk", "아무도 너를 도와주지 않아."],
["sgsh", "talk", "더 슬퍼해라… 더 깊이…"],
["sgsh", "talk", "너에게서도 슬픔의 냄새가 나는구나."],
["sgsh", "talk", "그 불빛을 치워라! 눈이 부시다!"],
["sgsh", "talk", "친구라고…? 그런 따뜻한 건… 싫다!"],
["sgsh", "talk", "너의 슬픔도… 잘 먹겠다."],
["sgsh", "die", "따뜻하다… 이것이… 친구라는 것인가…"],
["sgsh", "talk", "감히…! 이 아이의 슬픔은 아주 맛있었는데!"],
["p3gi", "skill", "거인의 쿵 찍기!"],
["p3gi", "skill", "땅이여, 흔들려라!"],
["p3gi", "skill", "거인 주먹!"],
["p3gi", "talk", "틈새가… 열렸다… 모두… 부순다…"],
["p3gi", "talk", "작다… 너무 작다…"],
["p3gi", "talk", "시간의 틈으로… 떨어져라…"],
["p3gi", "talk", "쿵! 납작해져라!"],
["p3gi", "talk", "화났다… 거인… 화났다!"],
["p3gi", "talk", "몸이… 갈라진다…"],
["p3gi", "talk", "거인이… 이겼다…"],
["p3gi", "die", "틈새가… 닫힌다… 졸리다…"],
["nox", "skill", "시간의 바늘! 무릎 꿇어라!"],
["nox", "skill", "멈춘 화살 감옥!"],
["nox", "skill", "과거의 잔상! 도망칠 수 없다!"],
["nox", "skill", "시간 빨리 감기!"],
["nox", "skill", "시간의 화살!"],
["nox", "skill", "시간 정지!"],
["nox", "skill", "거꾸로!"],
["nox", "talk", "사십 년을 기다렸다. 이 순간만을!"],
["nox", "talk", "시간을 되돌릴 수 있다면, 너도 그러지 않겠느냐?"],
["nox", "talk", "네 동료들의 시간도 곧 멈출 것이다."],
["nox", "talk", "네 시간은 내 손안에 있다."],
["nox", "talk", "영원히 멈춘 시간 속에서 잠들어라."],
["nox", "talk", "또 왔나, 꼬마. 이번엔 네 시간도 멈춰 주마."],
["nox", "talk", "크윽… 그렇다면 네 시간을 멈춰 주마!"],
["nox", "talk", "모든 걸 40년 전으로 되돌려 주마!"],
["nox", "talk", "안 돼… 시간이… 흐른다…! 멈춰야 하는데… 멈춰야…!"]
]
KIND_RATE = {"skill": 10, "talk": 0, "die": -10}
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, "voice_cache")
OUT = os.path.join(HERE, "bossvoice.js")


def spec(boss, kind, text):
    v, rate, pitch = BOSS[boss]
    return VOICES[v], "%+d%%" % (rate + KIND_RATE[kind]), "%+dHz" % pitch, text


def path_of(sp):
    return os.path.join(CACHE, hashlib.sha1("|".join(sp).encode("utf-8")).hexdigest()[:20] + ".mp3")


def ready(p):
    return os.path.exists(p) and os.path.getsize(p) > 500


async def one(sem, line, state):
    import edge_tts
    sp = spec(*line)
    p = path_of(sp)
    if not ready(p):
        async with sem:
            for n in range(4):
                try:
                    tmp = p + ".part"
                    await asyncio.wait_for(edge_tts.Communicate(sp[3], sp[0], rate=sp[1], pitch=sp[2]).save(tmp), 40)
                    os.replace(tmp, p)
                    if ready(p):
                        break
                except Exception as e:
                    state["err"] = "%s: %s" % (type(e).__name__, e)
                await asyncio.sleep(1.5 * (n + 1))
    state["n"] += 1
    print("[%3d/%d] %s %s" % (state["n"], len(LINES), "OK  " if ready(p) else "실패", line[2]), flush=True)


async def main():
    os.makedirs(CACHE, exist_ok=True)
    state = {"n": 0, "err": ""}
    sem = asyncio.Semaphore(3)
    await asyncio.gather(*(one(sem, l, state) for l in LINES))
    data, miss = {}, []
    for l in LINES:
        p = path_of(spec(*l))
        if ready(p):
            with open(p, "rb") as f:
                data[l[0] + "|" + l[2]] = base64.b64encode(f.read()).decode("ascii")
        else:
            miss.append(l[2])
    if not data:
        print("\n음성을 하나도 받지 못했습니다. 인터넷 연결이나 회사 방화벽을 확인해 주세요.\n" + state["err"])
        return 1
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("window.BVOX=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print("\n완성: %s (%.1f MB, %d개)" % (OUT, os.path.getsize(OUT) / 1048576, len(data)))
    if miss:
        print("못 받은 대사 %d개 - 한 번 더 실행하면 이어서 받습니다.\n%s" % (len(miss), state["err"]))
        return 2
    return 0


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    sys.exit(asyncio.run(main()))
