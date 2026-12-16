// ==========================================
// MYBUDGET — APPLICATION JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // Éléments HTML
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");
  const currentDate = document.getElementById("current-date");

  // Récupération du thème sauvegardé
  const savedTheme = localStorage.getItem("mybudget-theme");
  const initialTheme = savedTheme === "light" ? "light" : "dark";

  // Application du thème
  function applyTheme(theme) {
    document.body.dataset.theme = theme;

    if (theme === "dark") {
      themeIcon.textContent = "☀";
      themeLabel.textContent = "Mode clair";
      themeToggle.setAttribute("aria-label", "Activer le mode clair");
    } else {
      themeIcon.textContent = "☾";
      themeLabel.textContent = "Mode sombre";
      themeToggle.setAttribute("aria-label", "Activer le mode sombre");
    }

    localStorage.setItem("mybudget-theme", theme);
  }

  // Thème initial
  applyTheme(initialTheme);

  // Changement de thème au clic
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.dataset.theme;
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
  });

  // Affichage de la date
  if (currentDate) {
    currentDate.textContent = new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
  }

  // Bouton d'ajout de transaction (fonction provisoire)
  const addTransaction = document.getElementById("add-transaction");

  if (addTransaction) {
    addTransaction.addEventListener("click", () => {
      alert("La fonctionnalité d'ajout de transaction sera bientôt disponible !");
    });
  }

  console.log("MyBudget est initialisé avec succès !");
});
