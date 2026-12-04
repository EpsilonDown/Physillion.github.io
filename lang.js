/* All interface text. Add a new language by copying one block. */
const I18N = {
  en: {
    title: "Physillion · zoom out the universe",
    tag: "Name rare physics answers. Grow from the Planck scale to the exosphere.",
    play: "PLAY", info: "ⓘ Info", soundOn: "🔊 Sound on", soundOff: "🔇 Sound off",
    seed: "Today's seed", ph: "Type an answer, press Enter",
    time: "Time Left: ", scores: "Scores: ", q: "Question",
    done: "Done ✓", next: "Next →", results: "See results →",
    final: "Final score", reach: "You grew to stage {n}: {s}", again: "PLAY AGAIN",
    how: "How to play", got: "Got it",
    h1: "You get 7 categories, 25 seconds each. Type answers and press Enter. Any answer that contains a known phrase counts, so extra words are fine.",
    h2: "Rarer answers earn more: {tiers}. Your score (max 5500) zooms the map out from the Planck scale to the exosphere.",
    h3: "Everyone gets the same 7 categories each day (seed = UTC date).",
    h4: "Each question is its own file in the <code>questions</code> folder; tiers live in <code>rarity.js</code>. After adding a file, add its name to <code>question_list.js</code>.",
    stage: "Stage", place: "placeholder", scale: "Length scale (m, log)",
    stages: ["Planck scale", "Atomic", "Subatomic", "Microscopic", "Trees", "Tower", "Continental", "Exosphere"]
  },
  ko: {
    title: "Physillion · 우주를 줌아웃하세요",
    tag: "희귀한 물리 정답을 맞혀 보세요. 플랑크 규모에서 외기권까지 커집니다.",
    play: "플레이", info: "ⓘ 정보", soundOn: "🔊 소리 켬", soundOff: "🔇 소리 끔",
    seed: "오늘의 시드", ph: "답을 입력하고 Enter를 누르세요",
    time: "남은 시간: ", scores: "점수: ", q: "문제",
    done: "완료 ✓", next: "다음 →", results: "결과 보기 →",
    final: "최종 점수", reach: "{n}단계까지 성장했습니다: {s}", again: "다시 하기",
    how: "게임 방법", got: "확인",
    h1: "주제 7개가 주어지고 주제당 25초입니다. 답을 입력하고 Enter를 누르세요. 알려진 표현이 포함되어 있으면 정답으로 인정되므로 다른 단어가 섞여도 괜찮습니다.",
    h2: "희귀한 답일수록 점수가 높습니다: {tiers}. 점수(최대 5500)가 오를수록 지도가 플랑크 규모에서 외기권까지 축소됩니다.",
    h3: "매일 모든 사람이 같은 7개 주제를 받습니다 (시드 = UTC 날짜).",
    h4: "각 문제는 <code>questions</code> 폴더의 개별 파일이고 등급은 <code>rarity.js</code>에 있습니다. 파일을 추가한 뒤 <code>question_list.js</code>에 파일 이름을 추가하세요.",
    stage: "단계", place: "임시 이미지", scale: "길이 규모 (m, 로그)",
    stages: ["플랑크 규모", "원자", "아원자", "미시 세계", "나무", "탑", "대륙", "외기권"]
  }
};
