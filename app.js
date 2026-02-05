const balance = document.getElementById("balance");
const form = document.getElementById("expenseForm");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");

// 🔹 Load old data from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// 🔹 Add transaction
function addTransaction(e) {
  e.preventDefault();

  if (text.value === "" || amount.value === "") return;

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value
  };

  transactions.push(transaction);
  updateLocalStorage();
  render();

  text.value = "";
  amount.value = "";
}

// 🔹 Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  render();
}

// 🔹 Render UI
function render() {
  list.innerHTML = "";
  let total = 0;

  transactions.forEach(t => {
    const li = document.createElement("li");
    li.classList.add(t.amount > 0 ? "plus" : "minus");

    li.innerHTML = `
      ${t.text}
      <span>₹${t.amount}</span>
      <button onclick="deleteTransaction(${t.id})">❌</button>
    `;

    list.appendChild(li);
    total += t.amount;
  });

  balance.innerText = total;
}

// 🔹 Update localStorage
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// 🔹 Event listener
form.addEventListener("submit", addTransaction);

// 🔹 Initial render (IMPORTANT)
render();
