// ==========================================
// MYBUDGET — APPLICATION JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // GESTION DU THÈME
  // ==========================================

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");
  const currentDate = document.getElementById("current-date");

  const savedTheme = localStorage.getItem("mybudget-theme");
  const initialTheme = savedTheme === "light" ? "light" : "dark";

  function applyTheme(theme) {
    document.body.dataset.theme = theme;

    if (theme === "dark") {
      if (themeIcon) themeIcon.textContent = "☀";
      if (themeLabel) themeLabel.textContent = "Mode clair";
      if (themeToggle) themeToggle.setAttribute("aria-label", "Activer le mode clair");
    } else {
      if (themeIcon) themeIcon.textContent = "☾";
      if (themeLabel) themeLabel.textContent = "Mode sombre";
      if (themeToggle) themeToggle.setAttribute("aria-label", "Activer le mode sombre");
    }

    localStorage.setItem("mybudget-theme", theme);
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.body.dataset.theme;
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // ==========================================
  // AFFICHAGE DE LA DATE
  // ==========================================

  if (currentDate) {
    currentDate.textContent = new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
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

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.contains("is-open") ? closeMenu() : openMenu();
    });
  }

  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (menuOverlay) menuOverlay.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  if (mobileMenu) {
    mobileMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // ==========================================
  // TRANSACTIONS (PROVISOIRE)
  // ==========================================

  const addTransaction = document.getElementById("add-transaction");

  if (addTransaction) {
    addTransaction.addEventListener("click", () => {
      alert("La fonctionnalité d'ajout de transaction sera bientôt disponible !");
    });
  }

  // ==========================================
  // GESTION DE L'ÉPARGNE
  // ==========================================

  const savingsAmount = document.getElementById("savings-amount");
  const savingsPercent = document.getElementById("savings-percent");
  const savingsProgress = document.getElementById("savings-progress");
  const savingsTarget = document.getElementById("savings-target");
  const savingsRemaining = document.getElementById("savings-remaining");

  const savingsAdd = document.getElementById("savings-add");
  const savingsWithdraw = document.getElementById("savings-withdraw");
  const savingsEditTarget = document.getElementById("savings-edit-target");

  const savingsStatus = document.querySelector(".savings-status");
  const savingsHistory = document.getElementById("savings-history");

  const STORAGE_KEY = "mybudget-savings-v1";

  const defaultSavings = {
    amount: 150000,
    target: 500000,
    history: []
  };

  let savings = { ...defaultSavings };

  // RÉCUPÉRATION DES DONNÉES

  try {
    const storedSavings = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (
      storedSavings &&
      Number.isFinite(storedSavings.amount) &&
      Number.isFinite(storedSavings.target) &&
      storedSavings.amount >= 0 &&
      storedSavings.target > 0
    ) {
      savings.amount = storedSavings.amount;
      savings.target = storedSavings.target;
      savings.history = Array.isArray(storedSavings.history)
        ? storedSavings.history
        : [];
    }
  } catch (error) {
    console.warn("Erreur de récupération des données d'épargne.", error);
  }

  // FORMATAGE DES MONTANTS

  function formatMoney(amount) {
    return new Intl.NumberFormat("fr-FR", {
      maximumFractionDigits: 0
    }).format(amount) + " FCFA";
  }

  // FORMATAGE DES DATES

  function formatDate(date) {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date inconnue";
    }

    return new Intl.DateTimeFormat("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(parsedDate);
  }

  // SAUVEGARDE DES DONNÉES

  function saveSavings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savings));
    } catch (error) {
      alert("Impossible de sauvegarder les données sur cet appareil.");
      console.error(error);
    }
  }

  // AFFICHAGE DE L'HISTORIQUE

  function renderSavingsHistory() {
    if (!savingsHistory) return;

    savingsHistory.innerHTML = "";

    const operations = savings.history.filter((operation) =>
      operation &&
      ["Dépôt", "Retrait"].includes(operation.type) &&
      Number.isFinite(operation.amount) &&
      operation.amount > 0
    );

    if (operations.length === 0) {
      const empty = document.createElement("div");
      empty.className = "history-empty";

      const icon = document.createElement("span");
      icon.textContent = "🐷";

      const message = document.createElement("p");
      message.textContent = "Aucune opération pour le moment.";

      empty.appendChild(icon);
      empty.appendChild(message);
      savingsHistory.appendChild(empty);
      return;
    }

    operations.slice(0, 20).forEach((operation) => {
      const isDeposit = operation.type === "Dépôt";

      const item = document.createElement("div");
      item.className = "history-item";

      const icon = document.createElement("div");
      icon.className = "history-icon " + (isDeposit ? "deposit" : "withdraw");
      icon.textContent = isDeposit ? "↓" : "↑";

      const info = document.createElement("div");
      info.className = "history-info";

      const title = document.createElement("strong");
      title.textContent = operation.type;

      const date = document.createElement("small");
      date.textContent = formatDate(operation.date);

      info.appendChild(title);
      info.appendChild(date);

      const amount = document.createElement("div");
      amount.className = "history-amount " + (isDeposit ? "deposit" : "withdraw");
      amount.textContent = (isDeposit ? "+" : "−") + " " + formatMoney(operation.amount);

      item.appendChild(icon);
      item.appendChild(info);
      item.appendChild(amount);

      savingsHistory.appendChild(item);
    });
  }

  // MISE À JOUR DE LA CARTE ÉPARGNE

  function updateSavingsDisplay() {
    const percentage = savings.target > 0
      ? (savings.amount / savings.target) * 100
      : 0;

    const displayedPercentage = Math.min(100, percentage);
    const remaining = Math.max(0, savings.target - savings.amount);

    if (savingsAmount) {
      savingsAmount.textContent = formatMoney(savings.amount);
    }

    if (savingsTarget) {
      savingsTarget.textContent = formatMoney(savings.target);
    }

    if (savingsPercent) {
      savingsPercent.textContent = Math.round(displayedPercentage) + " %";
    }

    if (savingsProgress) {
      savingsProgress.style.width = displayedPercentage + "%";
      savingsProgress.setAttribute("role", "progressbar");
      savingsProgress.setAttribute("aria-valuemin", "0");
      savingsProgress.setAttribute("aria-valuemax", "100");
      savingsProgress.setAttribute("aria-valuenow", Math.round(displayedPercentage));
    }

    if (savingsRemaining) {
      savingsRemaining.textContent = remaining > 0
        ? formatMoney(remaining) + " restants"
        : "Objectif atteint !";
    }

    if (savingsStatus) {
      savingsStatus.textContent = savings.amount >= savings.target
        ? "Objectif atteint"
        : "En cours";
    }

    renderSavingsHistory();
  }

  // AJOUT D'UNE OPÉRATION À L'HISTORIQUE

  function addSavingsHistory(type, amount) {
    savings.history.unshift({
      type: type,
      amount: amount,
      date: new Date().toISOString()
    });

    saveSavings();
    updateSavingsDisplay();
  }

  // VALIDATION DES MONTANTS

  function askAmount(message) {
    const answer = prompt(message);

    if (answer === null) return null;

    const amount = Number(
      answer.trim().replace(/\s/g, "").replace(",", ".")
    );

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Veuillez saisir un montant valide supérieur à zéro.");
      return null;
    }

    return Math.round(amount);
  }

  // EFFECTUER UN DÉPÔT

  if (savingsAdd) {
    savingsAdd.addEventListener("click", () => {
      const amount = askAmount("Quel montant souhaitez-vous déposer (FCFA) ?");

      if (amount === null) return;

      savings.amount += amount;
      addSavingsHistory("Dépôt", amount);

      alert("Dépôt enregistré avec succès !");
    });
  }

  // EFFECTUER UN RETRAIT

  if (savingsWithdraw) {
    savingsWithdraw.addEventListener("click", () => {
      if (savings.amount <= 0) {
        alert("Votre épargne est vide. Aucun retrait possible.");
        return;
      }

      const amount = askAmount("Quel montant souhaitez-vous retirer (FCFA) ?");

      if (amount === null) return;

      if (amount > savings.amount) {
        alert("Solde insuffisant. Votre épargne disponible est de " +
          formatMoney(savings.amount) + ".");
        return;
      }

      savings.amount -= amount;
      addSavingsHistory("Retrait", amount);

      alert("Retrait enregistré avec succès !");
    });
  }

  // MODIFICATION DE L'OBJECTIF

  if (savingsEditTarget) {
    savingsEditTarget.addEventListener("click", () => {
      const newTarget = askAmount("Quel est votre nouvel objectif d'épargne (FCFA) ?");

      if (newTarget === null) return;

      const oldTarget = savings.target;
      savings.target = newTarget;

      savings.history.unshift({
        type: "Modification de l'objectif",
        amount: newTarget,
        previousTarget: oldTarget,
        date: new Date().toISOString()
      });

      saveSavings();
      updateSavingsDisplay();

      alert("Votre objectif a été modifié avec succès !");
    });
  }

  // AFFICHAGE INITIAL

  updateSavingsDisplay();

  console.log("MyBudget est initialisé avec succès !");
});
