/* Question file. One answer per string:
   "English name | points | english aliases | Korean name | Korean aliases"
   points: 10 = very common ... 100 = very rare.
   Matching: an answer counts if the player's text CONTAINS any name/alias phrase
   (extra words are fine, small typos allowed). Empty Korean name = reuse the English one. */
(window.PHYSCILLION_QUESTIONS = window.PHYSCILLION_QUESTIONS || []).push({
  q: "Name an Inequality or limit in Physics (One that has > or ⩾ in its definition)",
  qKo: "물리학에서 나오는 부등식 또는 한계 이름 대기 (> 이나 ⩾으로 표현되는 식)",
  a: [
    "Heisenberg uncertainty principle|10|uncertainty principle, law of uncertainty, uncertainty|하이젠베르크 불확정성 원리|불확정성 원리,불확정성,불확정성 원칙",
    "Landauer limit|40|landauer's principle|란다우어 한계|란다우어 원리",
    "Bell inequality|30|bell's inequality, bell's theorem|벨 부등식|벨의 부등식,벨 정리",
    "Second law of thermodynamics|20|entropy inequality|열역학 제2법칙|열역학 2법칙,엔트로피 증가",
    "Cauchy-Schwarz inequality|35|cauchy schwarz|코시-슈바르츠 부등식|코시 슈바르츠",
    "Carnot limit|45|carnot efficiency|카르노 한계|카르노 효율",
    "Bekenstein bound|55|bekenstein|베켄슈타인 한계|베켄슈타인 경계,베켄슈타인",
    "Chandrasekhar limit|40||찬드라세카르 한계|찬드라세카르",
    "Clausius inequality|55||클라우지우스 부등식|",
    "Eddington limit|50||에딩턴 한계|에딩턴 광도",
    "CHSH inequality|60|chsh|CHSH 부등식|",
    "Jensen's inequality|65||옌센 부등식|젠센 부등식",
    "Tsirelson bound|75||치렐손 한계|치렐손 경계",
    "Holevo bound|75||홀레보 한계|홀레보 경계",
    "Margolus-Levitin limit|80|margolus levitin|마골러스-레빈 한계|마골러스 레빈"
  ]
});
