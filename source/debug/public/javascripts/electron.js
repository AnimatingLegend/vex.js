import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { app, BrowserWindow } from "electron";

/**
 * Create a desktop window to display the debug menu.
 *
 * @returns {import("electron").BrowserWindow} - The desktop window.
 */
function createWindow() {
  const desktop = new BrowserWindow({
    width: 1280,
    height: 720,
    useContentSize: true, // Guarantees the canvas gets exact 1280x720 inside borders.
    autoHideMenuBar: true, // Hides the default File/Edit menu bar for a clean game look.
    backgroundColor: "#ffffff",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // TODO: Change this in the mere future!
  // Lock to 4:3 aspect ratio so pixel art doesn't stretch.
  desktop.setAspectRatio(4 / 3);
  desktop.setMinimumSize(480, 360);

  // Attach keyboard shortcuts for developer use.
  registerShortcuts(desktop);

  const projectIndex = path.join(process.cwd(), "index.html");
  // Load your project, or fallback to your debug menu if its not found.
  if (fs.existsSync(projectIndex)) {
    desktop.loadFile(projectIndex);
  } else {
    desktop.loadFile(path.join(import.meta.dirname, "../index.html"));
  }

  return desktop;
}

/**
 * Checks if the application was launched in development mode.
 * @use `npm run dev:desktop`
 */
const isDev = !app.isPackaged || process.argv.includes("--dev");

/**
 * Registers keyboard shortcuts on the game window.
 * @param {import("electron").BrowserWindow} - The desktop window.
 */
function registerShortcuts(window) {
  window.webContents.on("before-input-event", (event, input) => {
    // Don't do anything if the key wasn't pressed.
    if (input.type !== "keyDown") return;

    //
    // STANDARD SHORTCUTS
    // Always active for players.
    //

    // F11: Toggle Fullscreen.
    if (input.key === "F11") {
      window.setFullScreen(!window.isFullScreen());
      event.preventDefault();
    }

    //
    // DEVELOPER SHORTCUT
    // Only active with `npm run dev:desktop`.
    //

    // Ignore developer shortcuts if not in dev mode.
    if (!isDev) return;

    // F12 or CTRL+SHIFT+I: Toggle Chrome DevTools.
    if (
      input.key === "F12" ||
      (input.control && input.shift && input.key.toLowerCase() === "i")
    ) {
      window.webContents.toggleDevTools();
      event.preventDefault();
    }

    // F5 or CTRL+R: Reload current page.
    if (
      input.key === "F5" ||
      (input.control && input.key.toLowerCase() === "r")
    ) {
      window.reload();
      event.preventDefault();
    }
  });
}

app.whenReady().then(() => {
  console.log("ELECTRON: Desktop window created");
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    console.log("ELECTRON: Closing Desktop window.");
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
