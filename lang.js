/* All interface text. Add a new language by copying one block. */
const I18N = {
  en: {
    title: "Physillion",
    tag: "Name rare physics answers. Grow from the Planck scale to the exosphere.",
    play: "PLAY", random: "RANDOM", info: "ⓘ Info", soundOn: "🔊 Sound on", soundOff: "🔇 Sound off",
    seed: "Today's seed", ph: "Type an answer, press Enter",
    time: "Time Left: ", scores: "Scores: ", q: "Question",
    done: "Done ✓", next: "Next →", results: "See results →",
    final: "Final score", reach: "You grew to stage {n}: {s}", again: "PLAY RANDOM GAME",
    how: "How to play", got: "Got it",
    h1: "You get 7 categories, 25 seconds each. Type any answer and press Enter. Answer standard is from Wikipedia: if the page fits the category, it counts.",
    h2: "The less popular the Wikipedia page, the rarer the answer: {tiers}. Your score (max 8000) zooms the map out from the Planck scale to the exosphere.",
    h3: "Everyone gets the same 7 categories each day (seed = UTC date).",
    h4: "Questions live in <code>questions.js</code>; tiers and popularity thresholds live in <code>rarity.js</code>. An internet connection is needed.",
    stage: "Stage", place: "placeholder", scale: "Length scale (m, log) · score 0–8000",
    check: "Checking…", nopage: "Can't seem to find it...", nofit: "“{t}” doesn't fit this category", views: "views/mo",
    dup: "Already found", neterr: "Can't seem to find it...", 
    stages: ["Planck scale", "Particle scale", "Atomic scale", "Microscopic scale", "Classic scale", "Colossal scale", "Planetary scale", "Solar system scale", "Stellar scale", "Galactic scale"]
  },
  ko: {
    title: "Physillion · 본격 물리학 지식 테스트",
    tag: "희귀한 답을 말할수록 더 많은 점수를 얻을 수 있습니다. 플랑크 단위에서 우주까지!",
    play: "플레이", random: "랜덤", info: "ⓘ 정보", soundOn: "🔊 소리 켬", soundOff: "🔇 소리 끔",
    seed: "오늘의 시드", ph: "답을 입력하고 Enter를 누르세요",
    time: "남은 시간: ", scores: "점수: ", q: "문제",
    done: "완료 ✓", next: "다음 →", results: "결과 보기 →",
    final: "최종 점수", reach: "{n}단계까지 성장했습니다: {s}", again: "랜덤 게임 플레이",
    how: "게임 방법", got: "확인",
    h1: "주제 7개, 주제당 25초 시간이 주어집니다. 위키백과에서 검색해 문서가 주제에 맞으면 정답으로 인정됩니다.",
    h2: "위키백과 문서 조회수가 적을수록 희귀한 답으로 인정됩니다: {tiers}.",
    h3: "매일 모든 사람이 같은 7개 주제를 받습니다",
    h4: "문제는 <code>questions.js</code>, 등급과 인기도 기준은 <code>rarity.js</code>에 있습니다. 인터넷 연결이 필요합니다.",
    stage: "단계", place: "임시 이미지", scale: "길이 규모 (m, 로그) · 점수 0–8000",
    check: "위키백과 확인 중…", nopage: "찾을 수 없습니다...", nofit: "“{t}”은(는) 이 주제에 맞지 않습니다", views: "views/mo",
    dup: "이미 찾은 답입니다", neterr: "찾을 수 없습니다...",
    stages: ["플랑크 크기", "입자 크기", "원자 크기", "미시 세계", "고전 세계", "거대 세계", "행성 크기", "태양계 크기", "항성 크기", "은하 크기"]
  }
};
