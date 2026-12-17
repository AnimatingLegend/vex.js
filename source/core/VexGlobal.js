import VexSound from "../utils/sound/VexSound.js";

/**
 * @file VexGlobal.js
 *
 * @description Shared access to input, screen size, the active camera, and cached assets.
 * One object keeps these resources available across engine modules.
 */
const VexGlobal = {
  width: 0,
  height: 0,
  camera: null,
  state: null,
  elapsed: 0,

  isDesktop: false,

  keys: {
    _down: new Set(),
    _justPressed: new Set(),
    _justReleased: new Set(),

    pressed(code) {
      return this._down.has(code);
    },
    justPressed(code) {
      return this._justPressed.has(code);
    },
    justReleased(code) {
      return this._justReleased.has(code);
    },
    // Clear one-frame flags after updates so input events last exactly one frame.
    _endFrame() {
      this._justPressed.clear();
      this._justReleased.clear();
    },
    _onKeyDown(e) {
      if (!this._down.has(e.code)) this._justPressed.add(e.code);
      this._down.add(e.code);
    },
    _onKeyUp(e) {
      this._down.delete(e.code);
      this._justReleased.add(e.code);
    },
  },

  mouse: {
    screenX: 0,
    screenY: 0,
    pressed: false,
    justPressed: false,
    justReleased: false,

    // World X position under the cursor
    get x() {
      const camera = VexGlobal.camera;
      return camera
        ? camera.scroll.x + this.screenX / camera.zoom
        : this.screenX;
    },
    // World Y position under the cursor
    get y() {
      const camera = VexGlobal.camera;
      return camera
        ? camera.scroll.y + this.screenY / camera.zoom
        : this.screenY;
    },

    _onMove(e, canvas) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      this.screenX = (e.clientX - rect.left) * scaleX;
      this.screenY = (e.clientY - rect.top) * scaleY;
    },
    _onDown() {
      this.pressed = true;
      this.justPressed = true;
    },
    _onUp() {
      this.pressed = false;
      this.justReleased = true;
    },
    _overlaps(target) {
      if (!target) return false;

      const camera = VexGlobal.camera;
      let testX = this.x;
      let testY = this.y;

      if (camera && target.scrollFactor) {
        const factorX = target.scrollFactor.x ?? 1;
        const factorY = target.scrollFactor.y ?? 1;

        // Transform mouse to target's coordinate space based on its scrollFactor & zoom
        testX = camera.scroll.x * factorX + this.screenX / camera.zoom;
        testY = camera.scroll.y * factorY + this.screenY / camera.zoom;
      }

      return target.containsPoint(testX, testY);
    },
    overlaps(target) {
      return this._overlaps(target);
    },
    _endFrame() {
      this.justPressed = false;
      this.justReleased = false;
    },
  },

  // Reuse audio resources for repeated requests of the same URL.
  music: null,
  _soundCache: new Map(),

  // Share one loaded audio resource for repeated requests of the same path.
  loadSound(path) {
    if (this._soundCache.has(path)) return this._soundCache.get(path);
    const audio = new VexSound(path);
    this._soundCache.set(path, audio);
    return audio;
  },

  // Give each playback its own audio node so effects can overlap.
  playSound(path, volume = 1) {
    const base = this.loadSound(path);
    const instance = new VexSound(base.audio.cloneNode());
    instance.volume = volume;
    instance.play();
    return instance;
  },

  // Keep background music exclusive so a new track replaces the current one.
  playMusic(path, volume = 1, loop = true) {
    if (this.music) this.music.stop();
    this.music = new VexSound(path);
    this.music.loop = loop;
    this.music.volume = volume;
    this.music.play();
    return this.music;
  },

  // Support both immediate stops and smoother transitions between tracks.
  stopMusic(fadeOut = 0) {
    if (!this.music) return;
    if (fadeOut > 0) this.music.fadeOut(fadeOut);
    else this.music.stop();
  },

  // Reuse loaded images so repeated requests do not fetch them again.
  _imageCache: new Map(),

  // Cache the in-flight promise so concurrent requests share one image load.
  async loadImage(path) {
    if (this._imageCache.has(path)) return this._imageCache.get(path);

    const img = new Image();
    const promise = new Promise((resolve, reject) => {
      img.onload = () => resolve(img);
      img.onerror = (err) => {
        this._imageCache.delete(path);
        reject(err); // Evict from cache on failure.
      };
    });
    img.src = path;
    this._imageCache.set(path, promise);
    return promise;
  },

  // Release the current state's objects before the next state takes ownership.
  switchState(newState) {
    if (this.state) this.state.destroy();
    this.state = newState;
    this.state.create();
  },
};

export default VexGlobal;
