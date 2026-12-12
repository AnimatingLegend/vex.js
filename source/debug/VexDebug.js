/**
 * @file VexDebug.js
 *
 * @description Provides visual debugging overlays for development builds.
 */
export const VexDebug = {
  enabled: false,
  drawBounds: true,
  wireframe: false,

  fps: 0,
  _frames: 0,
  _fpsTimer: 0,

  logs: [],
  maxLogs: 8,

  log(...args) {
    const message = args
      .map((v) => (typeof v === "object" ? JSON.stringify(v) : String(v)))
      .join(" ");
    this.logs.push(message);
    if (this.logs.length > this.maxLogs) this.logs.shift();
  },

  clearLogs() {
    this.logs.length = 0;
  },

  _trackFrame(deltaSeconds) {
    this._frames++;
    this._fpsTimer += deltaSeconds;
    if (this._fpsTimer >= 1) {
      this.fps = Math.round(this._frames / this._fpsTimer);
      this._frames = 0;
      this._fpsTimer = 0;
    }
  },

  drawOverlay(ctx, state) {
    if (!this.enabled) return;

    const { living, total } = this._countObjects(state);
    const lines = [
      `FPS: ${this.fps}`,
      `Objects: ${living} / ${total}`,
      ...this.logs,
    ];

    ctx.save();
    ctx.font = "12px monospace";
    ctx.textBaseline = "top";

    const lineHeight = 16;
    const padding = 8;
    const boxHeight = lines.height * lineHeight + padding * 2;

    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(8, 8, 240, boxHeight);

    ctx.fillStyle = "#00ff88";
    lines.forEach((line, i) => {
      if (i >= 2) ctx.fillStyle = "#ffffff"; // Logs in white below green stats.
      ctx.fillText(line, 8 + padding, 8 + padding + i * lineHeight);
    });
    ctx.restore();
  },
};
