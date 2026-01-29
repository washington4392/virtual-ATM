const CORRECT_PIN = "1234";

let account = JSON.parse(localStorage.getItem("account")) || {
  balance: 0,
  transactions: [],
};

const loginScreen = document.getElementById("login-screen");
const atmScreen = document.getElementById("atm-screen");
const balanceEl = document.getElementById("balance");
const historyEl = document.getElementById("history");

function login() {
  const pin = document.getElementById("pin").value;

  if (pin === CORRECT_PIN) {
    loginScreen.classList.add("hidden");
    atmScreen.classList.remove("hidden");
    renderUI();
  } else {
    document.getElementById("error").textContent = "Incorrect PIN";
  }
}

function logout() {
  atmScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  document.getElementById("pin").value = "";
}

function deposit() {
  const amount = +document.getElementById("amount").value;
  if (amount <= 0) return alert("Enter a valid amount");

  account.balance += amount;
  account.transactions.push({
    type: "deposit",
    amount,
    date: new Date().toLocaleString(),
  });

  updateStorage();
  renderUI();
}

function withdraw() {
  const amount = +document.getElementById("amount").value;
  if (amount <= 0) return alert("Enter a valid amount");

  if (amount > account.balance) {
    alert("Insufficient balance");
    return;
  }

  account.balance -= amount;
  account.transactions.push({
    type: "withdraw",
    amount,
    date: new Date().toLocaleString(),
  });

  updateStorage();
  renderUI();
}

function renderUI() {
  balanceEl.textContent = account.balance;
  historyEl.innerHTML = "";

  account.transactions
    .slice()
    .reverse()
    .forEach((tx) => {
      const li = document.createElement("li");
      li.classList.add(tx.type);
      li.innerHTML = ` 
            <span>${tx.type.toUpperCase()}</span> 
            <span>KES ${tx.amount}</span> 
        `;
      historyEl.appendChild(li);
    });

  document.getElementById("amount").value = "";
}

function updateStorage() {
  localStorage.setItem("account", JSON.stringify(account));
}
