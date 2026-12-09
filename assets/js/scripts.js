const root = document.documentElement; // the <html> element
const toggle = document.getElementById("theme-toggle");
const icon = document.getElementById("theme-icon");
const label = document.getElementById("theme-label");

const STORAGE_KEY = "preferred-theme";

function loadSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (error) { }
}

function applyTheme(theme) {
  const isDark = theme === "dark";

  root.setAttribute("data-theme", theme);

  toggle.setAttribute("aria-pressed", String(isDark));
  icon.textContent = isDark ? "☀️" : "🌙";
  label.textContent = isDark ? "Standard Mode" : "Zen Mode";
}


const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const startingTheme = loadSavedTheme() || (prefersDark ? "dark" : "light");
applyTheme(startingTheme);

toggle.addEventListener("click", function () {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  applyTheme(next);
  saveTheme(next);
});