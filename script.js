const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-label");
const copyButton = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");
const portrait = document.getElementById("portrait");
const profilePhoto = portrait.querySelector(".profile-photo");
profilePhoto.addEventListener("error", () => portrait.classList.add("is-fallback"));

function setTheme(theme, save = true) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";

  if (save) {
    try { localStorage.setItem("profile-theme", theme); } catch { /* Storage may be disabled. */ }
  }
}

try {
  const savedTheme = localStorage.getItem("profile-theme");
  if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme, false);
} catch { /* Use the default light theme when storage is unavailable. */ }

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.setAttribute("readonly", "");
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";
  document.body.appendChild(temporaryInput);
  temporaryInput.select();
  const copied = document.execCommand("copy");
  temporaryInput.remove();
  if (!copied) throw new Error("Copy command was unavailable");
}

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  const buttonText = copyButton.querySelector("span");
  try {
    await copyText(email);
    buttonText.textContent = "Copied!";
    copyStatus.textContent = "Email address copied to clipboard.";
    copyButton.classList.add("is-copied");
  } catch {
    buttonText.textContent = "Copy unavailable";
    copyStatus.textContent = "Could not copy the email address. Please try again.";
  }
  window.setTimeout(() => {
    buttonText.textContent = "Copy email";
    copyButton.classList.remove("is-copied");
    copyStatus.textContent = "";
  }, 2200);
});

document.getElementById("year").textContent = new Date().getFullYear();

