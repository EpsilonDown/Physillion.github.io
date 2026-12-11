/* PHYSILLION QUESTIONS - edit by hand, add as many as you like.
   en       : question shown in English
   ko       : question shown in Korean
   keywords : what the player's Wikipedia page must contain. ALL keywords must be found.
              The text searched = page title + short description + intro paragraph + visible categories.
                "a|b|c"  -> a string: matches if ANY of a, b, c appears (case-insensitive, partial words ok)
                /regex/i -> a regular expression (do not use the g flag) */
window.PHYSILLION_QUESTIONS = [
  { en: "Name a physicist born before 18th century", ko: "18세기 전에 태어난 물리학자 이름 대기",
    keywords: ["physicist", /\b(180[1-9]|18[1-9]\d|1900) births\b/i] },   // "1879 births" category
  { en: "Name a physicists born in the 18th century", ko: "18세기에 태어난 물리학자 이름 대기",
    keywords: ["physicist", /\b(180[1-9]|18[1-9]\d|1900) births\b/i] },   // "1879 births" category
  { en: "Name a physicists born in the 19th century", ko: "19세기에 태어난 물리학자 이름 대기",
    keywords: ["physicist", /\b(180[1-9]|18[1-9]\d|1900) births\b/i] },   // "1879 births" category
  { en: "Name a physicists born in the 20th century", ko: "20세기에 태어난 물리학자 이름 대기",
    keywords: ["physicist", /\b(180[1-9]|18[1-9]\d|1900) births\b/i] },   // "1879 births" category
  { en: "Name a physics equation", ko: "물리학 방정식 하나 대기",
    keywords: ["equation|formula|law|equivalence", "physic|mechanic|relativ|electromagnet|thermodynam|quantum|gravit"] },
   { en: "Name a physics theory", ko: "물리학 이론 하나 대기",
    keywords: ["equation|formula|law|equivalence|theory", "physic|mechanic|relativ|electromagnet|thermodynam|quantum|gravit"] },
  { en: "Name a function used in Physics", ko: "물리학에서 쓰이는 함수 이름 대기",
    keywords: ["function|polynomial|operator|distribution", "physic|quantum|mechanic|wave|oscillat|differential equation"] },
  { en: "Name a stellar object", ko: "천체 이름 대기",
    keywords: [/\b(planet|star|moon|comet|nebula|galaxy|black hole|asteroid|supernova|pulsar|quasar|satellite)\b/i,
               "astronom|solar system|space|cosmos|universe|galaxy|constellation|astrophys"] },
  { en: "Name a fundamental constant of physics", ko: "물리학에 쓰이는 기본 상수 이름 대기",
    keywords: ["constant", "physic|fundamental|universal"] },
  { en: "Name a physics laboratory", ko: "물리학 연구소 이름 대기",
    keywords: ["laborator|institute|observatory|accelerator|research centre|research center|facility",
               "physic|particle|nuclear|accelerat|gravitational|quantum"] },
  { en: "Name a physics experiment", ko: "물리학 실험 이름 대기",
    keywords: ["experiment|pendulum|prism|chamber|radiation|effect|scattering|interferomet|diffraction|apparatus",
               "physic|optic|light|particle|quantum|radiation|gravit|mechanic"] },
   { en: "Name a subfield of physics", ko: "물리학의 하위분야 이 대기",
    keywords: ["study|dynamics|mechanics",
               "physic|quantum|thermodynam|entropy|relativ|astrophys|stellar|star"] },
  { en: "Name an Inequality or limit in Physics", ko: "물리학 부등식 또는 한계 이름 대기",
    keywords: ["inequalit|bound|limit|uncertainty|principle|theorem",
               "physic|quantum|thermodynam|entropy|relativ|astrophys|stellar|star"] },
  { en: "Name a historical physics theory / hypothesis that has been refuted", ko: "지금은 반박된 물리학 가설 하나 대기",
    keywords: [/superseded|obsolete|discredited|disproved|refuted|abandoned|falsified|rejected|outdated|debunked/i,
           "theory|hypothesis|model|ether|aether|principle",
           "physic|heat|light|motion|gravit|astronom|cosmolog|mechanic|electr|atom|matter"] },
  { en: "Name a 'space' used in physics", ko: "물리학에 쓰이는 '공간' 이름 대기",
    keywords: [/\bspaces?\b/i,
           "physic|quantum|mechanic|relativ|dynamical|thermodynam|field theory"] },
   { en: "Name a force used in physics", ko: "물리학에 쓰이는 힘 이름 대기",
    keywords: [/\bforces?\b/i,
           "physic|mechanic|newton|motion|interaction|acceleration|particle"] },
   { en: "Name a method used in physics", ko: "물리학에 쓰이는 방법 이름 대기",
    keywords: ["method|technique|approximation|algorithm|simulation|perturbation",
           "physic|quantum|mechanic|numerical|computational|differential equation"] },
   { en: "Name a unit used in physics", ko: "물리학에 쓰이는 단위 이름 대기",
    keywords: [/\bunits?\b/i,
           /\bSI\b|international system|measur|physic|energy|force|length|mass|pressure|charge|distance|temperature|magnetic/i] },
  { en: "Name an experimental tool used in physics", ko: "물리학에 쓰이는 도구 이름 대기",
    keywords: ["instrument|device|detector|apparatus|spectrometer|meter|counter|interferometer|accelerator|chamber|oscilloscope|microscope|telescope|laser|sensor|equipment",
           "physic|measur|experiment|particle|laborator|radiation|light|electric"] },
  { en: "Name an unsolved theory or hypothesis in physics", ko: "물리학에서 아직 검증되지 않은 이론이나 가설 대기",
    keywords: [/unsolved problems in physics|beyond the standard model|hypothetical|speculative|conjectur|unverified|undetected|yet to be|not (yet|been) (observed|detected|confirmed|proven)/i,
           "physic|quantum|cosmolog|particle|gravit|relativ|universe"] },
  { en: "Name a variable in physics usually denoted with 'alpha'", ko: "물리학에서 알파로 보통 표기되는 변수 대기",
    keywords: [/(denoted|symbol|represented|written|labell?ed|usually|commonly)[^.;]{0,60}[\s"“'‘(]a[\s"”'’),.;]|\b(acceleration|semi-major axis|scale factor|lattice (constant|parameter)|bohr radius)\b/i,
           "physic|acceleration|axis|scale|constant|radius|orbit|cosmolog|distance|length|crystal"] },
  { en: "Name a variable in physics usually denoted with 'a'", ko: "물리학에서 'a'로 보통 표기되는 변수 대기",
    keywords: [/(denoted|symbol|represented|written|labell?ed|usually|commonly)[^.;]{0,60}[\s"“'‘(]a[\s"”'’),.;]|\b(acceleration|semi-major axis|scale factor|lattice (constant|parameter)|bohr radius)\b/i,
           "physic|acceleration|axis|scale|constant|radius|orbit|cosmolog|distance|length|crystal"] },
];
