import Storage from './storage.js';

const BudgetManager = {
    STORAGE_KEY: 'budgetExpenses',
    expenses: [],

    init() {
        this.loadExpenses();
        this.renderExpenses();
        this.updateTotal();
        this.bindEvents();
    },

    bindEvents() {
        const form = document.getElementById('expense-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addExpense();
        });

        const expenseList = document.getElementById('expense-list');
        expenseList.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-expense-btn')) {
                const id = e.target.closest('li').dataset.id;
                this.deleteExpense(id);
            }
        });
    },

    loadExpenses() {
        this.expenses = Storage.load(this.STORAGE_KEY, []);
    },

    saveExpenses() {
        Storage.save(this.STORAGE_KEY, this.expenses);
    },

    addExpense() {
        const descriptionInput = document.getElementById('expense-description');
        const amountInput = document.getElementById('expense-amount');
        const categoryInput = document.getElementById('expense-category');

        const newExpense = {
            id: Date.now().toString(),
            description: descriptionInput.value,
            amount: parseFloat(amountInput.value),
            category: categoryInput.value,
        };

        this.expenses.push(newExpense);
        this.saveExpenses();
        this.renderExpenses();
        this.updateTotal();

        descriptionInput.value = '';
        amountInput.value = '';
    },

    deleteExpense(id) {
        this.expenses = this.expenses.filter(expense => expense.id !== id);
        this.saveExpenses();
        this.renderExpenses();
        this.updateTotal();
    },

    renderExpenses() {
        const expenseList = document.getElementById('expense-list');
        expenseList.innerHTML = '';

        if (this.expenses.length === 0) {
            expenseList.innerHTML = '<li>Nessuna spesa registrata.</li>';
            return;
        }

        this.expenses.forEach(expense => {
            const li = document.createElement('li');
            li.dataset.id = expense.id;
            li.innerHTML = `
                <div class="expense-item-details">
                    <div class="expense-item-description">${expense.description}</div>
                    <div class="expense-item-category">${expense.category}</div>
                </div>
                <span class="expense-item-amount">€${expense.amount.toFixed(2)}</span>
                <button class="delete-expense-btn" aria-label="Elimina spesa">🗑️</button>
            `;
            expenseList.appendChild(li);
        });
    },

    updateTotal() {
        const totalExpenses = document.getElementById('total-expenses');
        const total = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        totalExpenses.textContent = `€${total.toFixed(2)}`;
    }
};

export default BudgetManager;
