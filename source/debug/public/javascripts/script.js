// Vex.js Version taken straight from `package.json`
fetch("../../../package.json")
  .then((res) => res.json())
  .then((pkg) => {
    document.querySelector(".vex-version").textContent = `(v${pkg.version})`;
  });

// SVG Icons for debug menu.
export const ICONS = {
  file: "./assets/images/test_file.svg",
  folder: "./assets/images/test_folder.svg",
};

// Test entries.
export const ENTRIES = [
  {
    name: "examples/collision (Visual Test)",
    type: "folder",
    class: "web-icon",
    href: "../../../examples/collision/",
  },
  {
    name: "examples/gameplay",
    type: "folder",
    class: "web-icon",
    href: "../../../examples/gameplay/",
  },
  {
    name: "examples/jump! (Written by F4LDR)",
    type: "folder",
    href: "../../../examples/jump/",
  },
  {
    name: "examples/sound (Visual Test)",
    type: "folder",
    href: "../../../examples/sound/",
  },
  {
    name: "examples/text_and_particles (Box Clicker)",
    type: "folder",
    href: "../../../examples/text/",
  },
  {
    name: "examples/tilemap_rendering (WIP)",
    type: "folder",
    href: "../../../examples/tilemap/",
  },
  {
    name: "examples/tweens (Visual Test)",
    type: "folder",
    href: "../../../examples/tweens/",
  },
];

// Get the file grid and dynamically render it to the page.
const fileGrid = document.getElementById("file-grid");
ENTRIES.forEach(({ name, type, href }) => {
  const list = document.createElement("li");
  list.className = "file-item";
  list.innerHTML = `<a href="${href}"><img src="${ICONS[type]}" alt="${type}" /> <span>${name}</span></a>`;
  fileGrid.appendChild(list);
});
