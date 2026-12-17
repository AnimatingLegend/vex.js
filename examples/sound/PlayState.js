import { VexState, VexText, VexSprite, VexGlobal } from "../../index.js";

export default class PlayState extends VexState {
  create() {
    this.musicPath = "./assets/sound/NCS_Electric_PopMusic.wav";

    this.descText = new VexText(
      100,
      100,
      "Click on the block to Play / Fade in the song",
    )
      .setFont("20px Courier New")
      .setBold(true)
      .setColor("#ffffff")
      .screenCenter();
    this.descText.x = 55;
    this.descText.y = 110;
    this.add(this.descText);

    this.block = new VexSprite(255, 180).makeGraphic(120, 120, "#ffffff");
    this.add(this.block);

    this.descTextTwo = new VexText(100, 100, "Space to fade out")
      .setFont("20px Courier New")
      .setBold(true)
      .setColor("#ffffff")
      .screenCenter();
    this.descTextTwo.x = 210;
    this.descTextTwo.y = 350;
    this.add(this.descTextTwo);
  }

  update(dt) {
    super.update(dt);

    // Start looping music with a 2-second smooth fade-in.
    if (VexGlobal.mouse.justPressed && VexGlobal.mouse._overlaps(this.block)) {
      const music = VexGlobal.playMusic(this.musicPath, 0, true);
      if (music !== null) music.fadeIn(2, 0.8);
      console.log("[SOUND TEST] Playing Music (0.8 fade-in effect)");
    }

    // Stop playing music with a 2-second smooth fade-out.
    if (VexGlobal.keys.justPressed("Space")) {
      VexGlobal.stopMusic(2);
      console.log("Fading Out (2s)...\nClick to Play Again");
    }
  }
}
