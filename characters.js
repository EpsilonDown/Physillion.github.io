/* BACKGROUND CHARACTERS - who can appear and how they move.
   motion: "static"     slides in from a side, stays, slides out
           "horizontal" travels across the screen from one side to the other
           "float"      slides in, drifts around smoothly, slides out
           "orbit"      slides in, circles around a point, slides out
   scale : size multiplier.  Every character enters from the left or right edge. */
window.PHYSILLION_CHARACTERS = {
  string1: { img: "characters/string1.png", motion: "horizontal", scale: 1.25 },
  string2: { img: "characters/string2.png", motion: "float",      scale: 1 },
  electron: { img: "characters/electron.png", motion: "float",      scale: 1 },
  higgs: { img: "characters/higgs.png", motion: "float",      scale: 1 },
  proton: { img: "characters/proton.png", motion: "float",      scale: 1 },
  photon: { img: "characters/photon.png", motion: "float",      scale: 1 },
};

/* Which characters can appear on each stage (1 = Planck scale ... 10 = Galactic scale).
   Placeholders: the two stage-1 characters are used everywhere until the other stages get their own. */
window.PHYSILLION_STAGE_CHARACTERS = {
  1:  ["string1", "string2"],
  2:  ["photon", "proton", "electron"],
  3:  ["higgs"],
  4:  [],
  5:  [],
  6:  [],
  7:  [],
  8:  [],
  9:  [],
  10: []
};
