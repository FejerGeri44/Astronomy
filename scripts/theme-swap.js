const themes = [
  "light-theme",
  "dark-theme",
  "blue-theme",
  "red-theme",
  "green-theme",
  "pink-theme",
];

function applyTheme(themeName) {
  document.body.classList.remove(...themes);
  document.body.classList.add(themeName);
}

document.getElementById("light-theme-button").onclick = () =>
  applyTheme("light-theme");
document.getElementById("dark-theme-button").onclick = () =>
  applyTheme("dark-theme");
document.getElementById("blue-theme-button").onclick = () =>
  applyTheme("blue-theme");
document.getElementById("red-theme-button").onclick = () =>
  applyTheme("red-theme");
document.getElementById("green-theme-button").onclick = () =>
  applyTheme("green-theme");
document.getElementById("pink-theme-button").onclick = () =>
  applyTheme("pink-theme");
