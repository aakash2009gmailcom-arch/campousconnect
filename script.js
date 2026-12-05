
const today = document.getElementById("today");
const themeBtn = document.getElementById("themeBtn");

// Display today's date
if (today) {
  today.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// Load saved theme
const savedTheme = localStorage.getItem("campusTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

// Update button text
function updateTheme() {
  if (!themeBtn) return;

  themeBtn.textContent =
    document.body.classList.contains("dark")
      ? "Light mode"
      : "Dark mode";
}

updateTheme();

// Dark mode button click
if (themeBtn) {
  themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const isDark =
      document.body.classList.contains("dark");

    localStorage.setItem(
      "campusTheme",
      isDark ? "dark" : "light"
    );

    updateTheme();
  });
}
