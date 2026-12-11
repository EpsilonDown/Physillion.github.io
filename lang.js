/* All interface text. Add a new language by copying one block. */
const I18N = {
  en: {
    title: "Physillion · zoom out the universe",
    tag: "Name rare physics answers. Grow from the Planck scale to the exosphere.",
    play: "PLAY", random: "RANDOM", info: "ⓘ Info", soundOn: "🔊 Sound on", soundOff: "🔇 Sound off",
    seed: "Today's seed", ph: "Type an answer, press Enter",
    time: "Time Left: ", scores: "Scores: ", q: "Question",
    done: "Done ✓", next: "Next →", results: "See results →",
    final: "Final score", reach: "You grew to stage {n}: {s}", again: "PLAY AGAIN",
    how: "How to play", got: "Got it",
    h1: "You get 7 categories, 25 seconds each. Type any answer and press Enter. Physillion looks it up on Wikipedia: if the page fits the category, it counts. After a correct answer the timer runs twice as fast.",
    h2: "The less popular the Wikipedia page, the rarer the answer: {tiers}. Your score (max 5500) zooms the map out from the Planck scale to the exosphere.",
    h3: "Everyone gets the same 7 categories each day (seed = UTC date). RANDOM ignores the seed.",
    h4: "Questions live in <code>questions.js</code>; tiers and popularity thresholds live in <code>rarity.js</code>. An internet connection is needed.",
    stage: "Stage", place: "placeholder", scale: "Length scale (m, log) · score 0–5500",
    check: "Checking Wikipedia…", nopage: "No Wikipedia page found", nofit: "“{t}” doesn't fit this category",
    dup: "Already found", neterr: "Can't reach Wikipedia", views: "views/mo",
    stages: ["Planck scale", "Atomic", "Subatomic", "Microscopic", "Trees", "Tower", "Continental", "Exosphere"]
  },
  ko: {
    title: "Physillion · 우주를 줌아웃하세요",
    tag: "희귀한 물리 정답을 맞혀 보세요. 플랑크 규모에서 외기권까지 커집니다.",
    play: "플레이", random: "랜덤", info: "ⓘ 정보", soundOn: "🔊 소리 켬", soundOff: "🔇 소리 끔",
    seed: "오늘의 시드", ph: "답을 입력하고 Enter를 누르세요",
    time: "남은 시간: ", scores: "점수: ", q: "문제",
    done: "완료 ✓", next: "다음 →", results: "결과 보기 →",
    final: "최종 점수", reach: "{n}단계까지 성장했습니다: {s}", again: "다시 하기",
    how: "게임 방법", got: "확인",
    h1: "주제 7개가 주어지고 주제당 25초입니다. 답을 입력하고 Enter를 누르세요. 위키백과에서 검색해 문서가 주제에 맞으면 정답으로 인정됩니다. 정답을 맞히면 타이머가 2배 빨라집니다.",
    h2: "위키백과 문서가 덜 알려질수록 희귀한 답입니다: {tiers}. 점수(최대 5500)가 오를수록 지도가 플랑크 규모에서 외기권까지 축소됩니다.",
    h3: "매일 모든 사람이 같은 7개 주제를 받습니다 (시드 = UTC 날짜). 랜덤은 시드를 사용하지 않습니다.",
    h4: "문제는 <code>questions.js</code>, 등급과 인기도 기준은 <code>rarity.js</code>에 있습니다. 인터넷 연결이 필요합니다.",
    stage: "단계", place: "임시 이미지", scale: "길이 규모 (m, 로그) · 점수 0–5500",
    check: "위키백과 확인 중…", nopage: "위키백과 문서를 찾을 수 없습니다", nofit: "“{t}”은(는) 이 주제에 맞지 않습니다",
    dup: "이미 찾은 답입니다", neterr: "위키백과에 연결할 수 없습니다", views: "조회/월",
    stages: ["플랑크 규모", "원자", "아원자", "미시 세계", "나무", "탑", "대륙", "외기권"]
  }
};
