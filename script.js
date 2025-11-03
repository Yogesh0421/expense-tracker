const descInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const incomeBtn = document.getElementById('income-btn');
const expenseBtn = document.getElementById('expense-btn');
const clearBtn = document.getElementById('clear-btn');
const tableBody = document.getElementById('transaction-body');
const balanceDisplay = document.getElementById('balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let balance = calculateBalance();

updateUI();

// Button handlers
incomeBtn.addEventListener('click', () => handleTransaction('income'));
expenseBtn.addEventListener('click', () => handleTransaction('expense'));
clearBtn.addEventListener('click', clearAllTransactions);

function handleTransaction(type) {
  const desc = descInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (!desc || isNaN(amount) || amount <= 0) {
    alert('Please enter valid description and amount.');
    return;
  }

  const newTransaction = {
    id: Date.now(),
    description: desc,
    amount,
    type
  };

  transactions.push(newTransaction);
  updateLocalStorage();
  updateUI();

  descInput.value = '';
  amountInput.value = '';
}

function calculateBalance() {
  return transactions.reduce((total, tx) => {
    return tx.type === 'income' ? total + tx.amount : total - tx.amount;
  }, 0);
}

function updateUI() {
  tableBody.innerHTML = '';
  let runningBalance = 0;

  transactions.forEach(tx => {
    runningBalance = tx.type === 'income'
      ? runningBalance + tx.amount
      : runningBalance - tx.amount;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${tx.description}</td>
      <td>₹${tx.amount}</td>
      <td class="type-${tx.type}">${tx.type}</td>
      <td>₹${runningBalance}</td>
      <td><button class="delete-btn" onclick="deleteTransaction(${tx.id})">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });

  balance = calculateBalance();
  balanceDisplay.textContent = balance;
}

function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function clearAllTransactions() {
  if (confirm('Are you sure you want to clear all transactions?')) {
    transactions = [];
    balance = 0;
    updateLocalStorage();
    updateUI();
  }
}

function deleteTransaction(id) {
  transactions = transactions.filter(tx => tx.id !== id);
  updateLocalStorage();
  updateUI();
}
