/* PHYSILLION QUESTIONS - edit by hand, add as many as you like.
   en       : question shown in English
   ko       : question shown in Korean
   keywords : what the player's Wikipedia page must contain. ALL keywords must be found.
              The text searched = page title + short description + intro paragraph + visible categories.
                "a|b|c"  -> a string: matches if ANY of a, b, c appears (case-insensitive, partial words ok)
                /regex/i -> a regular expression (do not use the g flag) */
window.PHYSILLION_QUESTIONS = [
  { en: "Physicists born in the 19th century", ko: "19세기에 태어난 물리학자",
    keywords: ["physicist", /\b(180[1-9]|18[1-9]\d|1900) births\b/i] },   // "1879 births" category
  { en: "Physics equations", ko: "물리학 방정식",
    keywords: ["equation|formula|law|equivalence", "physic|mechanic|relativ|electromagnet|thermodynam|quantum|gravit"] },
  { en: "Functions used in Physics", ko: "물리학에서 쓰이는 함수",
    keywords: ["function|polynomial|operator|distribution", "physic|quantum|mechanic|wave|oscillat|differential equation"] },
  { en: "Named stellar objects", ko: "이름 있는 천체",
    keywords: [/\b(planet|star|moon|comet|nebula|galaxy|black hole|asteroid|supernova|pulsar|quasar|satellite)\b/i,
               "astronom|solar system|space|cosmos|universe|galaxy|constellation|astrophys"] },
  { en: "Fundamental constants", ko: "기본 상수",
    keywords: ["constant", "physic|fundamental|universal"] },
  { en: "Physics laboratories", ko: "물리학 연구소",
    keywords: ["laborator|institute|observatory|accelerator|research centre|research center|facility",
               "physic|particle|nuclear|accelerat|gravitational|quantum"] },
  { en: "Physics experiments", ko: "물리학 실험",
    keywords: ["experiment|pendulum|prism|chamber|radiation|effect|scattering|interferomet|diffraction|apparatus",
               "physic|optic|light|particle|quantum|radiation|gravit|mechanic"] },
  { en: "Inequalities & limits in Physics", ko: "물리학의 부등식과 한계",
    keywords: ["inequalit|bound|limit|uncertainty|principle|theorem",
               "physic|quantum|thermodynam|entropy|relativ|astrophys|stellar|star"] }
];
