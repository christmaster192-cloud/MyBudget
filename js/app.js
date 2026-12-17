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
  // GESTION DES TRANSACTIONS
  // ==========================================

  const addTransaction = document.getElementById("add-transaction");
  const transactionList = document.getElementById("transaction-list");
  const balanceDisplay = document.getElementById("balance");
  const monthlyIncome = document.getElementById("monthly-income");
  const monthlyExpenses = document.getElementById("monthly-expenses");

  const TRANSACTION_STORAGE_KEY = "mybudget-transactions-v1";

  const demoTransactions = [
    {
      id: 1,
      type: "expense",
      title: "Courses alimentaires",
      amount: 25000,
      category: "Alimentation",
      date: new Date().toISOString()
    },
    {
      id: 2,
      type: "income",
      title: "Salaire",
      amount: 300000,
      category: "Revenus",
      date: new Date().toISOString()
    },
    {
      id: 3,
      type: "expense",
      title: "Transport",
      amount: 15000,
      category: "Déplacement",
      date: new Date().toISOString()
    },
    {
      id: 4,
      type: "expense",
      title: "Internet",
      amount: 10000,
      category: "Abonnement",
      date: new Date().toISOString()
    }
  ];

  let transactions = [];

  try {
    const storedTransactions = localStorage.getItem(
      TRANSACTION_STORAGE_KEY
    );

    if (storedTransactions === null) {
      transactions = demoTransactions;
      localStorage.setItem(
        TRANSACTION_STORAGE_KEY,
        JSON.stringify(transactions)
      );
    } else {
      const parsedTransactions = JSON.parse(storedTransactions);
      transactions = Array.isArray(parsedTransactions)
        ? parsedTransactions
        : [];
    }
  } catch (error) {
    console.error("Erreur de récupération des transactions.", error);
    transactions = [];
  }

  function saveTransactions() {
    try {
      localStorage.setItem(
        TRANSACTION_STORAGE_KEY,
        JSON.stringify(transactions)
      );
      return true;
    } catch (error) {
      alert("Impossible de sauvegarder les transactions sur cet appareil.");
      console.error(error);
      return false;
    }
  }

  function renderTransactions() {
    if (!transactionList) return;

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      empty.textContent = "Aucune transaction enregistrée.";
      transactionList.appendChild(empty);
      return;
    }

    const recentTransactions = [...transactions].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    recentTransactions.forEach((transaction) => {
      const isIncome = transaction.type === "income";

      const item = document.createElement("div");
      item.className = "transaction";

      const icon = document.createElement("div");
      icon.className = "transaction-icon";
      icon.textContent = isIncome ? "↙" : "↗";

      const info = document.createElement("div");
      info.className = "transaction-info";

      const title = document.createElement("strong");
      title.textContent = transaction.title;

      const details = document.createElement("small");
      details.textContent =
        transaction.category + " · " + formatDate(transaction.date);

      const amount = document.createElement("strong");
      amount.className = isIncome ? "text-success" : "text-danger";
      amount.textContent =
        (isIncome ? "+" : "−") + " " + formatMoney(transaction.amount);

      info.appendChild(title);
      info.appendChild(details);

      const actions = document.createElement("div");
      actions.className = "transaction-actions";

      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "transaction-action edit";
      editButton.textContent = "Modifier";
      editButton.addEventListener("click", () => {
        editTransaction(transaction.id);
      });

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "transaction-action delete";
      deleteButton.textContent = "Supprimer";
      deleteButton.addEventListener("click", () => {
        deleteTransaction(transaction.id);
      });

      actions.appendChild(editButton);
      actions.appendChild(deleteButton);

      item.appendChild(icon);
      item.appendChild(info);
      item.appendChild(amount);
      item.appendChild(actions);

      transactionList.appendChild(item);
    });
  }

  function editTransaction(id) {
    const transaction = transactions.find(
      (item) => String(item.id) === String(id)
    );

    if (!transaction) return;

    const newTitle = prompt("Nom de la transaction :", transaction.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
      alert("Le nom de la transaction est obligatoire.");
      return;
    }

    const amountInput = prompt(
      "Montant en FCFA :",
      String(transaction.amount)
    );

    if (amountInput === null) return;

    const newAmount = Number(
      amountInput.replace(/\s/g, "").replace(",", ".")
    );

    if (!Number.isFinite(newAmount) || newAmount <= 0) {
      alert("Saisis un montant valide supérieur à zéro.");
      return;
    }

    const newCategory = prompt(
      "Catégorie :",
      transaction.category
    );

    if (newCategory === null) return;

    const previousValues = { ...transaction };

    transaction.title = newTitle.trim();
    transaction.amount = newAmount;
    transaction.category = newCategory.trim() || "Autre";

    if (!saveTransactions()) {
      Object.assign(transaction, previousValues);
      return;
    }

    renderTransactions();
    updateFinancialSummary();

    alert("Transaction modifiée avec succès !");
  }

  function deleteTransaction(id) {
    const index = transactions.findIndex(
      (item) => String(item.id) === String(id)
    );

    if (index === -1) return;

    const confirmed = confirm(
      "Veux-tu vraiment supprimer cette transaction ?"
    );

    if (!confirmed) return;

    const deletedTransaction = transactions.splice(index, 1)[0];

    if (!saveTransactions()) {
      transactions.splice(index, 0, deletedTransaction);
      return;
    }

    renderTransactions();
    updateFinancialSummary();

    alert("Transaction supprimée avec succès !");
  }

  function updateFinancialSummary() {
    const now = new Date();

    const totalIncome = transactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amount, 0);

    const totalExpenses = transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);

    const currentMonthTransactions = transactions.filter((transaction) => {
      const date = new Date(transaction.date);

      return !Number.isNaN(date.getTime()) &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();
    });

    const incomeThisMonth = currentMonthTransactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amount, 0);

    const expensesThisMonth = currentMonthTransactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);

    if (balanceDisplay) {
      balanceDisplay.textContent = formatMoney(
        totalIncome - totalExpenses
      );
    }

    if (monthlyIncome) {
      monthlyIncome.textContent = formatMoney(incomeThisMonth);
    }

    if (monthlyExpenses) {
      monthlyExpenses.textContent = formatMoney(expensesThisMonth);
    }
  }

  if (addTransaction) {
    addTransaction.addEventListener("click", () => {
      const selectedType = prompt(
        "Quel type de transaction ?\n1 - Revenu\n2 - Dépense"
      );

      if (selectedType === null) return;

      const normalizedType = selectedType.trim().toLowerCase();

      if (!["1", "2", "revenu", "dépense", "depense"].includes(normalizedType)) {
        alert("Choix invalide. Saisis 1 pour un revenu ou 2 pour une dépense.");
        return;
      }

      const type = ["1", "revenu"].includes(normalizedType)
        ? "income"
        : "expense";

      const title = prompt("Nom de la transaction :");

      if (title === null || !title.trim()) {
        alert("Le nom de la transaction est obligatoire.");
        return;
      }

      const amountInput = prompt("Montant en FCFA :");

      if (amountInput === null) return;

      const amount = Number(
        amountInput.replace(/\s/g, "").replace(",", ".")
      );

      if (!Number.isFinite(amount) || amount <= 0) {
        alert("Saisis un montant valide supérieur à zéro.");
        return;
      }

      const category = prompt("Catégorie de la transaction :") || "Autre";

      const transaction = {
        id: Date.now(),
        type: type,
        title: title.trim(),
        amount: amount,
        category: category.trim() || "Autre",
        date: new Date().toISOString()
      };

      transactions.unshift(transaction);

      saveTransactions();
      renderTransactions();
      updateFinancialSummary();

      alert("Transaction enregistrée avec succès !");
    });
  }

  renderTransactions();
  updateFinancialSummary();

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
