// ==========================================
// MYBUDGET — APPLICATION JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ÉLÉMENTS HTML
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");
  const currentDate = document.getElementById("current-date");

  // GESTION DU THÈME
  const savedTheme = localStorage.getItem("mybudget-theme");
  const initialTheme = savedTheme === "light" ? "light" : "dark";

  function applyTheme(theme) {
    document.body.dataset.theme = theme;

    if (theme === "dark") {
      if (themeIcon) themeIcon.textContent = "☀";
      if (themeLabel) themeLabel.textContent = "Mode clair";
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Activer le mode clair");
      }
    } else {
      if (themeIcon) themeIcon.textContent = "☾";
      if (themeLabel) themeLabel.textContent = "Mode sombre";
      if (themeToggle) {
        themeToggle.setAttribute("aria-label", "Activer le mode sombre");
      }
    }

    localStorage.setItem("mybudget-theme", theme);
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.body.dataset.theme;
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(newTheme);
    });
  }

  // AFFICHAGE DE LA DATE
  if (currentDate) {
    currentDate.textContent = new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
  }

  // AJOUT DE TRANSACTION (PROVISOIRE)
  const addTransaction = document.getElementById("add-transaction");

  if (addTransaction) {
    addTransaction.addEventListener("click", () => {
      alert("La fonctionnalité d'ajout de transaction sera bientôt disponible !");
    });
  }

  // ==========================================
  // MENU MOBILE
  // ==========================================

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuOverlay = document.getElementById("menu-overlay");
  const menuClose = document.getElementById("menu-close");

  function openMenu() {
    if (!menuToggle || !mobileMenu || !menuOverlay) return;

    mobileMenu.classList.add("is-open");
    menuOverlay.classList.add("is-visible");
    menuToggle.classList.add("is-open");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fermer le menu");
  }

  function closeMenu() {
    if (!menuToggle || !mobileMenu || !menuOverlay) return;

    mobileMenu.classList.remove("is-open");
    menuOverlay.classList.remove("is-visible");
    menuToggle.classList.remove("is-open");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  }

  // Bouton hamburger
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("is-open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  // Bouton de fermeture
  if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
  }

  // Clic sur le fond sombre
  if (menuOverlay) {
    menuOverlay.addEventListener("click", closeMenu);
  }

  // Touche Échap
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Fermeture après sélection d'une rubrique
  if (mobileMenu) {
    mobileMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });
  }

  console.log("MyBudget est initialisé avec succès !");
});
