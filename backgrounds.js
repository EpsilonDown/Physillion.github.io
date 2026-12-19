/* STAGE BACKGROUNDS - one picture per stage (1..10), shown behind the game and zooming out as the score grows.
   1. Upload your pictures to the backgrounds/ folder of the site.
   2. Put each file name between the quotes below, e.g. "backgrounds/planck.png".
   Leave "backgrounds/.png" as it is for a stage with no picture yet: a plain colour gradient is shown instead.
   Tips: landscape pictures around 1920x1080 work best (they are stretched to cover the screen, centred);
   keep each file small (under ~1 MB) so the next stage loads quickly. Pictures load only when needed. */
window.PHYSILLION_BACKGROUNDS = {
  1:  "backgrounds/planckstage.png",   // Planck scale
  2:  "backgrounds/quantumstage.png",   // Particle scale
  3:  "backgrounds/quantumstage.png",   // Atomic scale
  4:  "backgrounds/microstage.png",   // Microscopic scale
  5:  "backgrounds/classicstage.png",   // Classic scale
  6:  "backgrounds/continentalstage.png",   // Colossal scale
  7:  "backgrounds/globestage.png",   // Planetary scale
  8:  "backgrounds/solarstage.png",   // Solar system scale
  9:  "backgrounds/stellarstage.jpeg",   // Stellar scale
  10: "backgrounds/galaxy.jpeg"    // Galactic scale
};
