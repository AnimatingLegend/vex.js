# Changelog

All notable changes to Vex.js are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.4] - [2026-12-11]

**EXTREME** Security Update

### Added

- `CI`: Create `pr: dependencies` label for @dependabot PR's.

### Changed

- `Deps-Dev`: Update the following development dependencies:
  - `globals`: Bump from `v17.14.0` to `v17.15.0`. ([`edb6a9b`](https://github.com/AnimatingLegend/vex.js/commit/edb6a9b02970344562b63a00e9219b20b86ef3e5)) - by @dependabot in [#13](https://github.com/AnimatingLegend/vex.js/pull/13)
  - `prettier`: Bump from `v3.10.1` to `v3.10.2`. ([`3365d92`](https://github.com/AnimatingLegend/vex.js/commit/3365d92b6accdf0c05050b6c25dc9b2a4c019ff7)) - by @dependabot in [#12](https://github.com/AnimatingLegend/vex.js/pull/12)

### Fixed

- `Security/Dev-Deps`: Bump `cross-spawn` from `v7.0.6` to `v7.1.2`. ([`efe030d`](https://github.com/AnimatingLegend/vex.js/commit/efe030d4624b84e76373e9fd0c7ac175e5762aa7)) - by @dependabot in [#14](https://github.com/AnimatingLegend/vex.js/pull/14)
  - `Windows`: Fix command & argument injection vulnerabilities when spawning batch files & parsing commands.
- `Security/Dev-Deps`: Bump `compression` to `v1.8.2`.
  - Fix a potential DoS caused by a memory leak when a response closes prematurely.
- `Security/Dev-Deps`: Bump `minimatch` to `v11.0.9`.
  - Fix a potential DoS caused by globparts amplification.

- `Docs`: Update package import name & demo directory paths
  - Update the "[Quick Start](./README.md#-quick-start)" example to import from "`@animatinglegend/vex.js`".
  - Update demo scene paths in the "[Interactive Demos](./README.md#-interactive-demos)" table from `test/` to `examples/`.

---

## [1.1.3] - [2026-11-30]

_Minor_ Security Update

### Added

- `CI`: Add Node.js 24 to the GitHub Actions workflow.
- `CI`: Configure Dependabot to check NPM dependencies weekly.

### Changed

- `Demo(s)`: Move runnable demos from `test/` to `examples/`.
- `Deps-Dev`: Update the following development dependencies:
  - `serve`: bump from `v14.2.6` to `v14.2.8`. ([`175f53c`](https://github.com/AnimatingLegend/vex.js/commit/175f53c7f42d4361abf7c5e5310ea3450784b1d6)) - by @Dependabot in [#7](https://github.com/AnimatingLegend/vex.js/pull/7)
  - `eslint`: bump from `v10.11.0` to `v10.16.0`. ([`f0e101a`](https://github.com/AnimatingLegend/vex.js/commit/f0e101a15a42cdd439ae80ebd40035c872518407)) - by @Dependabot in [#8](https://github.com/AnimatingLegend/vex.js/pull/8)
  - `globals`: bump from `v17.12.0` to `v17.14.0`. ([`895dcde`](https://github.com/AnimatingLegend/vex.js/commit/895dcdeff9fccd0ee425c0fcb5c828abbce9b21b)) - by @Dependabot in [#9](https://github.com/AnimatingLegend/vex.js/pull/9)
  - `prettier`: bump from `v3.9.9` to `v3.10.1`. ([`1a59f1b`](https://github.com/AnimatingLegend/vex.js/commit/1a59f1b1b506c0e7e680765506192a2dd1e3c44b)) - by @Dependabot in [#10](https://github.com/AnimatingLegend/vex.js/pull/10)
  - `vitest`: bump from `v5.0.2` to `v5.1.2`. ([`c0e00f7`](https://github.com/AnimatingLegend/vex.js/commit/c0e00f739b6ec98efd1836f68076186de1183482)) - by @Dependabot
    in [#11](https://github.com/AnimatingLegend/vex.js/pull/11)

### Fixed

- `Docs`: Fix grammatical errors and correct API links.
- `VexAnimationController`: Call `addByFrame()` from `addByPrefix()` and `addByIndices()` instead of the nonexistent `add()` method.

## New Contributors for 1.1.3

@Dependabot made their first contribution in [#10](https://github.com/AnimatingLegend/vex.js/pull/10)

---

## [1.1.2] - [2026-11-24]

### Added

- `Demo/Collision`: Add interactive visual collision resolution demo. It includes:
  - Vertical & Horizontal Phasing
  - Immovable & Mutual Displacement
  - Edge Contact sliding
  - Live touching contact HUD indicator
- `Docs`: Added [`VexSound`](./docs/API/VexSound.md) & [`VexTilemap`](./docs/API/VexTilemap.md) API References.
- `VexText`: Add multi-line support text rendering.

### Changed

- `Source` **[INTERNAL]**: Organize subdirectories:
  - Moved `VexCamera` & `VexGroup` => `source/objects/world/`.
  - Moved `VexTilemap` => `source/objects/`.
  - Moved `VexText` => `source/objects/`.
  - Moved `VexEmitter` => `source/utils/effects/`.
  - Moved `VexSound` => `source/utils/sound/`.
  - Update `index.js` exports & internal import paths.
- `Docs/API`: Updated the following API references & Guide examples:
  - Update [`VexAtlas`](./docs/API/VexAtlas.md) docs to reflect [`VexAnimationController`](./docs/API/VexAnimationController.md) integration.
  - Add missing "[Appearance](./docs/API/VexSprite.md#appearance)" table in [`VexSprite`](./docs/API/VexSprite.md).
  - Correct `VexEmitter.fadeParticle` duration and emit return value docs.
  - Fix syntax errors and typos in [Sprite-Atlases](./docs/GUIDES/sprite-atlases.md) & [Timers](./docs/GUIDES/timers.md) guides.
- `VexAnimationController`: Reimplemented `addByFrames` for regular spritesheets.
- `VexGlobal.mouse`: Make hit testing consistent by implementing the following:
  - Screen-space Input
  - Camera-Scrolling / Camera-Zooming
  - CSS Scaled Canvases
- `VexState`: Enforce substate replacement & teardown behavior:
  - Cancel all active tweens on destroyed states & group members.
  - Clear `VexTimerManager` timers on state destruction.
  - `openSubState` now cleanly closes existing substates before replacing them.

### Fixed

- `Demo(s)`: Remove duplicate `camera.update(dt)` calls from test scenes.
- `Demo/Text`: Fix `makeGraphic()` argument order & `holdTimer` integration:
  - Pass `width`, `height`, & `color` properly for the block sprite.
  - Properly initialize `holdTimer` & `holdInterval`.
  - Use `burstParticle(8)` instead of hard-coding the emit loop.
  - Chain `screenCenter()` on all elements.
- `VexAtlas`: Read TexturePacker's `spriteSourceSize`, `frame.h` & `sourceSize.h` fields correctly to prevent trimmed offsets and source dimensions not being preserved.
- `VexAtlas` / `VexGlobal`: Evict failed image & atlas request from their caches so later attempts can retry.
- `VexEmitter`: Pass fade tween options using the supported signatures:
  - Guard `fadeParticle` against calls when no particle has been emitted.
  - Remove the `particleLifesSpan` argument so options (`ease` & `onComplete`) are received by `VexTween.tween`.
- `VexGame`: Prevented repeated `start()` calls from scheduling multiple game loops.
- `VexGame`: Reject non-positive framerates.
- `VexTimer`: Handle zero / negative durations safely.
- `VexTween`: Handle zero-durations safely + Guard active lists during updates.

### Removed

- `VexGroup`: Remove debug logging from query methods.

---

## [1.1.1] - [2026-11-05]

**Urgent** hotfix update for NPM releases

### Added

- `CI`: Added GitHub Actions workflow to automatically publish package releases to NPM upon release creation.

### Changed

- `Package`: Scoped package name to `@animatinglegend/vex.js` in `package.json`.
- `Chore`: Updated repository clone/installation links in README & CONTRIBUTING docs.

---

## [1.1.0] - [2026-11-05]

**OFFICIAL** NPM RELEASE!

### Added

- `VexObject`: New base class for motion and collision.
  - `VexSprite` and `VexText` now extend it.
  - `VexObject.collide(a, b)` resolves overlaps using the new `last`, `touching`, and `immovable` fields.
  - `screenCenter()` centers an object on the X/Y axis.
  - `containsPoint(x, y)` checks whether a point, or an object with `x` and `y`, is inside an object.
- `VexAtlas`: New class for loading sprite atlases from Sparrow `.xml` and TexturePacker `.json` files, cached by path.
- `VexTimer`: New class for delays and repeating timers with loops, countdown getters, pausing, and a static `wait()`.
- `VexTimerManager`: New class that manages and updates active timers.
  - `VexTimer.globalManager` is updated by `VexGame` every frame.
- `VexGlobal`: `mouse._overlaps(target)` helper for mouse hit checks.
- `VexAnimationController`: `setFrames()`, `addByPrefix()`, and `addByIndices()` for animating from atlas frames.
- `VexSprite`: `frames` getter and setter, and atlas trim offsets (`offsetX`, `offsetY`) applied when drawing.
- `VexSprite`: `flipX` and `flipY` for mirroring, and chainable `setPosition()` and `setSize()`.
- `VexEmitter`: Configurable, pooled particle bursts with `burstParticle()`, speed ranges, gravity, auto-fade, and a pool size limit.
- `VexEmitter`: Color customization for particles.
- `VexEase` [**TWEENS**]: Implemented the following easing curves:
  - `sineIn`
  - `sineOut`
  - `sineInOut`
  - `bounceOut`
- `VexText`: Chainable builder methods:
  - `setColor()`
  - `setFont()`
  - `setBold()`
  - `setAlpha()`
  - `setAlign()`
- `VexSignal`: `hasListeners` getter.
- `VexGame`: `container` option, used to create and attach a canvas when none is found.
- `Demo/Jump!`: Endless runner demo. ([`04b490f`](https://github.com/AnimatingLegend/vex.js/commit/04b490f41130679e3222866d6c8957ca39805135)) - by @F4LDR in [#4](https://github.com/AnimatingLegend/vex.js/pull/4)
- `Demo/Tweens`: Tween demo comparing the new easing curves side by side.
- `Docs`: User documentation in `docs/` with a getting started guide, concepts, an API reference, and how-to guides. ([`0c8c33c`](https://github.com/AnimatingLegend/vex.js/commit/0c8c33cbfb598d4ce2124d39c5db968cf1eeb926)) - by @AaronAugustin & @AnimatingLegend in [#5](https://github.com/AnimatingLegend/vex.js/pull/5).
- `Docs`: Update README with features, installation, a quick start, a demo catalog, and API documentation.
- `Package`: `exports` map and expanded keywords for discoverability.
- `Package`: `docs/` included in the published files.
- `Tests/Timers`: Unit tests for `VexTimer` and `VexTimerManager`.

### Changed

- `Source` [**BREAKING**]: Complete `source/` overhaul. ([**READ MORE ON THE DIRECTORY HERE**](./docs/README.md))
  - `Demo(s)`: Updated the `VexGame` import paths across the test demos.
  - The `index.js` exports are updated.
- `VexSprite` [**BREAKING**]: `loadGraphic()` is now synchronous and returns the sprite immediately so it can be chained.
- `VexTween`: Easing functions moved into a separate `VexEase` module. (NOTE: `VexTween.Easing` still works.)
- `VexSound`: `VexGlobal.playSound()` no longer builds a sound with `null` audio first.
- `VexEmitter`: Fade easing uses `VexEase` directly.
- `Demo/Gameplay`: Complete Gameplay demo rewrite:
  - WASD alongside the arrow keys + Shift to sprint
  - HUD control instructions
  - A landing dust effect
  - Platform collision through `VexObject.collide()`
  - And a cleaner level and HUD structure.
- `Demo/Text`: Text demo updated to use the builder methods & generic point checks.
- `Docs`: Refreshed the code snippets in the style guide.

### Fixed

- `VexGroup`: `recycle()` now revives the dead members it reuses, making recycled particles and pooled objects update and render again.
- `VexEmitter`: Fixed the value `emit()` returns, `autoFade` scaling, and the `fadeParticle()` tween.

---

## [1.0.3] - [2026-10-07]

### Added

- `VexGroup`: Added the following group members:
  - `getFirstAlive()` - Returns the first active, living member.
  - `getFirstDead` - Returns the first inactive member in the pool.
  - `countDead` - Returns the number of dead pool members.

### Fixed

- `VexState`: `destroy()` now destroys active subState's instead of leaking into a new state.
- `VexGroup`: `recycle()` now guards pool capacity before calling.
- `VexCamera`: Replaced direct `followLerp` multiplication with exponential decay, fixing framerate-dependent camera speed.
- [`test/gameplay/PlayState.js`](./test/gameplay/PlayState.js): Fixed side-collision teleport but falling from a platform.

---

## [1.0.2] - [2026-09-30]

Minor additions and tweaks to [`VexEmitter.js`](/source/effects/particles/VexEmitter.js)!

### Added

- `VexEmitter`: Particles now fade in, and out, via alpha tween over their lifespan instead of disappearing instantly.

```js
// Fade-out
this.particle.fadeParticle(0, 1.5, () => {
  console.log("particle fade-out complete!");
});

// Fade-in
this.particle.alpha = 0;
this.particle.fadeParticle(1, 1.5 () => {
  console.log("particle fade-in complete!");
});
```

### Fixed

- `VexEmitter`: `particle.lifeSpan` now properly assigns the emitter's lifespan to each particle that's currently active.
- `VexEmitter`: `particle.age` now age each frame, and are killed once they reach their lifespan.

---

## [1.0.1] - [2026-09-28]

### Added

- `Docs`: Added [`CONTRIBUTING.md`](./docs/CONTRIBUTING.md) for Issue / PR templates.
- `Docs`: Added [`CODE_STYLE_GUIDE.md`](./docs/CODE_STYLE_GUIDE.md) for contributors.
- `Chore(deps-dev)`: Added project tooling and package metadata.
  - Added `eslint` (`@eslint/js`, `globals`)
  - Added `serve`
  - Added `vitest`
- `VexSprite`: `animation` getter alias for `animationController`.

### Changed

- Added smooth camera lerping to [gameplay demo](./test/gameplay/PlayState.js).
- Clarified code comments in the `source/` directory.

### Fixed

- `CI`: Resolved `YAML` formatting for bug reports.
- `Docs`: Fix a plethora of grammar mistakes in the contribution guide. ([ec5ad92](https://github.com/AnimatingLegend/VexJS/commit/ec5ad929912d1faa0326b4fe16f2eccd170af33d)) - by @F4LDR
- `VexSprite`: `draw()` referenced `this.animation` instead of `this.animationController`.
- `VexSprite`: `draw()` using `frame.w`/`frame.h` instead of `frame.width`/`frame.height`, throwing `DOMException` errors on spritesheet draws.
- `VexSprite`: `anglularAcceleration` typo -> `angularAcceleration`.
- `VexCamera`: Removed duplicate `_flashAlpha` initialization in the constructor.
  - Added the missing `_fadeAlpha` initialization.
- `VexCamera`: Fixed `camera.flash()` timer from resetting every frame, instead of accumulating.
- `VexGlobal`: Mouse coordinates not scaled for CSS-resized canvas's.
- `VexTilemap`: Zoom culling: `endCol` & `endRow` not dividing by `camera.zoom`.

## New Contributors for 1.0.1

- @F4LDR made their first contribution in [ec5ad92](https://github.com/AnimatingLegend/VexJS/commit/ec5ad929912d1faa0326b4fe16f2eccd170af33d)

---

## [1.0.0] - [2026-09-25]

### Added

- `Core`:
  - VexAnimationController
  - VexEmitter
  - VexText
  - VexTilemap
  - VexSound
  - VexTween
  - VexBasic
  - VexCamera
  - VexGame
  - VexGlobal
  - VexGroup
  - VexSignal
  - VexSprite
  - VexState
- `Loop`: Fixed-timestep game loop.
- `Sprite`: Drag-limited acceleration integration for motion.

```js
sprite.acceleration.x = 800;
sprite.drag.x = 600;
sprite.maxVelocity.x = 200;
```

- `Animation`: Spritesheet-based frame animation.

```js
sprite.animation.add("run", [0, 1, 2, 3], 12, true);
sprite.animation.play("run");
```

- `Camera`: Follow, Flash, & Fade functions.

```js
camera.follow(player);
camera.flash(0.2, 0xff0000);
camera.fade(1, 0.5, () => console.log("done"));
```

- `Camera`: Follow Modes - `lock` (instant, Mario-style) & `lerp` (smoothed chase, Sonic-Style).

```js
camera.follow(player); // lock (default)
camera.follow(player, { mode: "lerp", lerp: 0.1 }); // smoothed chase
```

- `Input`: Keyboard/Mouse input via VexGlobal

```js
if (VexGlobal.keys.justPressed("Space")) player.velocity.y = -320;
if (VexGlobal.mouse.justPressed) {
  /* ... */
}
```

- `Tween`: Tween manager with basic easing curves.

```js:
VexTween.tween(sprite, { x: 300 }, 1, { ease: Tween.Easing.quadOut });
```

- `Tilemap`: CSV-based map parsing and camera-culled rendering.

```js
const tilemap = new VexTilemap(0, 0);
await tilemap.loadMapFromCSV(csvData, "tileset.png", 32, 32);
this.add(tilemap);
```

- `Sound`: Background music streaming and volume via `VexSound`.

```js
const music = VexGlobal.playMusic("vexTheme.wav");
if (music !== null) music.fadeIn(2, 0.8);
VexGlobal.stopMusic(2); // Smoothly fades out over 2 seconds.
```

- `PlayState`:
  - [Gameplay Demo](./test/gameplay/PlayState.js) with gravity, platform collision, & camera follow.
  - [Click Counter Demo](./test/text/PlayState.js) with live text rendering, and particle spawning.
  - [Tilemap Demo](./test/tilemap/PlayState.js) with CSV level loading & camera-culled tile rendering.
  - [Sound Demo](./test/sound/PlayState.js) with background music playback, looping, and volume fading.
- `Deps`: `package-lock.json` for reproducible installs.

### Changed

- `CI`: Removed `npm test` from the workflow, (no test suite exists yet; it was running the dev server & hanging.)

### Fixed

- `PlayState(temp)`: Score incrementing on any click instead of only clicks inside the target's sprite's bounds.
- `Camera`: Vertical centering using sprite width instead of height.
- `Sprite`: Draw position double-applying `camera.scroll`, causing drift instead of a locked view.
- `Loop`: Fixed timestep accumulator incrementing instead of decrementing, freezing the game.
- `PlayState`: Inverted platform collision logic causing the player to never fall.
- `Text`: Missing `ctx.fillText()` call in VexText's draw method.
- `CI`: Fixed Node.js CI from failing on every push due to missing `package-lock.json`.
