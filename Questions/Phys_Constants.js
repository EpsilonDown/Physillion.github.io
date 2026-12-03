/* Question file. One answer per string:
   "English name | points | english aliases | Korean name | Korean aliases"
   points: 100 = very common ... 10000 = very rare.
   Matching: an answer counts if the player's text CONTAINS any name/alias phrase
   (extra words are fine, small typos allowed). Empty Korean name = reuse the English one. */
(window.PHYSCILLION_QUESTIONS = window.PHYSCILLION_QUESTIONS || []).push({
  q: "Fundamental constants",
  qKo: "기본 상수",
  a: [
    "Speed of light|100|c|빛의 속도|광속,빛의 속력",
    "Planck constant|150|planck's constant, h|플랑크 상수|",
    "Gravitational constant|150|big g, newtonian constant|중력 상수|만유인력 상수,뉴턴 상수",
    "Electron mass|200||전자 질량|전자의 질량",
    "Electron charge|200|elementary charge|전자 전하|전자의 전하,기본 전하,전하량",
    "Fine-structure constant|35|fine structure constant, fine tuning constant, alpha|미세 구조 상수|미세구조상수,미세조정 상수",
    "Boltzmann constant|300||볼츠만 상수|",
    "Avogadro constant|300|avogadro's number, avogadro number|아보가드로 수|아보가드로 상수",
    "Proton mass|35||양성자 질량|양성자의 질량",
    "Neutron mass|45||중성자 질량|중성자의 질량",
    "Vacuum permittivity|500|epsilon naught, permittivity of free space|진공 유전율|진공의 유전율",
    "Vacuum permeability|500|mu naught, permeability of free space|진공 투자율|진공의 투자율",
    "Reduced Planck constant|45|hbar, h bar|환산 플랑크 상수|디랙 상수",
    "Gas constant|400|universal gas constant|기체 상수|기체상수,보편 기체 상수",
    "Stefan-Boltzmann constant|55|stefan boltzmann|슈테판-볼츠만 상수|슈테판 볼츠만",
    "Rydberg constant|600||뤼드베리 상수|리드버그 상수,뤼드베리",
    "Hubble constant|500||허블 상수|",
    "Cosmological constant|55||우주 상수|우주상수"
  ]
});
