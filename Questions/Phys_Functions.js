/* Question file. One answer per string:
   "English name | points | english aliases | Korean name | Korean aliases"
   points: 10 = very common ... 100 = very rare.
   Matching: an answer counts if the player's text CONTAINS any name/alias phrase
   (extra words are fine, small typos allowed). Empty Korean name = reuse the English one. */
(window.PHYSCILLION_QUESTIONS = window.PHYSCILLION_QUESTIONS || []).push({
  q: "What are some mathematical functions used in Physics?",
  qKo: "물리학에서 쓰이는 함수는?",
  a: [
    "Wavefunction|100|wave function, psi|파동함수|파동 함수",
    "Dirac delta function|150|delta function, dirac delta|디랙 델타 함수|델타 함수,디랙 델타",
    "Heaviside step function|350|step function, heaviside|헤비사이드 계단 함수|계단 함수,헤비사이드",
    "Gaussian|200|gaussian function, normal distribution|가우스 함수|가우시안,정규분포,가우스 분포",
    "Sine|100|sin|사인 함수|사인",
    "Cosine|100|cos|코사인 함수|코사인",
    "Exponential function|100|exp|지수 함수|지수함수",
    "Bessel functions|450|bessel|베셀 함수|",
    "Legendre polynomials|500|legendre|르장드르 다항식|르장드르",
    "Spherical harmonics|450||구면 조화 함수|구면조화함수",
    "Hamiltonian|300||해밀토니안|해밀턴 함수",
    "Lagrangian|300||라그랑지안|라그랑주 함수",
    "Partition function|500||분배 함수|분배함수",
    "Green's function|550|greens function|그린 함수|",
    "Gamma function|600||감마 함수|",
    "Riemann zeta function|75|zeta function|리만 제타 함수|제타 함수"
  ]
});
