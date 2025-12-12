// Financial Manager App - Main JavaScript

// Data structure
let transactions = [];
let categories = [];

// Default categories
const defaultCategories = [
    { name: 'Salary', budget: 0, type: 'income' },
    { name: 'Freelance', budget: 0, type: 'income' },
    { name: 'Investment', budget: 0, type: 'income' },
    { name: 'Food & Dining', budget: 500, type: 'expense' },
    { name: 'Transportation', budget: 200, type: 'expense' },
    { name: 'Entertainment', budget: 150, type: 'expense' },
    { name: 'Shopping', budget: 300, type: 'expense' },
    { name: 'Bills & Utilities', budget: 400, type: 'expense' },
    { name: 'Healthcare', budget: 200, type: 'expense' },
    { name: 'Education', budget: 250, type: 'expense' },
    { name: 'Other', budget: 100, type: 'expense' }
];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initializeEventListeners();
    updateUI();
});

// Load data from localStorage
function loadData() {
    const savedTransactions = localStorage.getItem('transactions');
    const savedCategories = localStorage.getItem('categories');
    
    if (savedTransactions) {
        transactions = JSON.parse(savedTransactions);
    }
    
    if (savedCategories) {
        categories = JSON.parse(savedCategories);
    } else {
        categories = [...defaultCategories];
        saveData();
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('categories', JSON.stringify(categories));
}

// Initialize event listeners
function initializeEventListeners() {
    // Transaction form
    document.getElementById('transactionForm').addEventListener('submit', handleAddTransaction);
    
    // Category form
    document.getElementById('categoryForm').addEventListener('submit', handleAddCategory);
    
    // Type change - update categories
    document.getElementById('type').addEventListener('change', updateCategoryDropdown);
    
    // Filter changes
    document.getElementById('filterType').addEventListener('change', filterTransactions);
    document.getElementById('filterCategory').addEventListener('change', filterTransactions);
    
    // Modal controls
    document.getElementById('categoryBtn').addEventListener('click', openCategoryModal);
    document.getElementById('closeModal').addEventListener('click', closeCategoryModal);
    
    // Close modal on outside click
    document.getElementById('categoryModal').addEventListener('click', (e) => {
        if (e.target.id === 'categoryModal') {
            closeCategoryModal();
        }
    });
}

// Handle add transaction
function handleAddTransaction(e) {
    e.preventDefault();
    
    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;
    
    if (!description || !amount || amount <= 0) {
        alert('Please enter valid transaction details');
        return;
    }
    
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date: new Date().toISOString()
    };
    
    transactions.unshift(transaction);
    saveData();
    updateUI();
    
    // Reset form
    e.target.reset();
    
    // Success animation
    const form = document.getElementById('transactionForm');
    form.classList.add('success-pulse');
    setTimeout(() => form.classList.remove('success-pulse'), 500);
}

// Handle add category
function handleAddCategory(e) {
    e.preventDefault();
    
    const name = document.getElementById('categoryName').value.trim();
    const budget = parseFloat(document.getElementById('categoryBudget').value);
    
    if (!name || budget < 0) {
        alert('Please enter valid category details');
        return;
    }
    
    // Check if category already exists
    if (categories.some(cat => cat.name.toLowerCase() === name.toLowerCase())) {
        alert('Category already exists');
        return;
    }
    
    const category = {
        name,
        budget,
        type: 'expense' // New categories are expense by default
    };
    
    categories.push(category);
    saveData();
    updateUI();
    
    // Reset form
    e.target.reset();
}

// Delete transaction
function deleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        transactions = transactions.filter(t => t.id !== id);
        saveData();
        updateUI();
    }
}

// Delete category
function deleteCategory(name) {
    if (confirm(`Are you sure you want to delete the category "${name}"?`)) {
        // Check if any transactions use this category
        const hasTransactions = transactions.some(t => t.category === name);
        if (hasTransactions) {
            alert('Cannot delete category with existing transactions. Please delete or reassign those transactions first.');
            return;
        }
        
        categories = categories.filter(c => c.name !== name);
        saveData();
        updateUI();
    }
}

// Update category dropdown based on type
function updateCategoryDropdown() {
    const type = document.getElementById('type').value;
    const categorySelect = document.getElementById('category');
    
    categorySelect.innerHTML = '';
    
    const filteredCategories = categories.filter(cat => cat.type === type);
    
    filteredCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.name;
        option.textContent = cat.name;
        option.className = 'bg-slate-800';
        categorySelect.appendChild(option);
    });
}

// Filter transactions
function filterTransactions() {
    const typeFilter = document.getElementById('filterType').value;
    const categoryFilter = document.getElementById('filterCategory').value;
    
    let filtered = [...transactions];
    
    if (typeFilter !== 'all') {
        filtered = filtered.filter(t => t.type === typeFilter);
    }
    
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(t => t.category === categoryFilter);
    }
    
    renderTransactions(filtered);
}

// Calculate totals
function calculateTotals() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expenses;
    
    return { income, expenses, balance };
}

// Update UI
function updateUI() {
    updateSummaryCards();
    updateCategoryDropdown();
    updateFilterCategoryDropdown();
    renderTransactions(transactions);
    renderCategories();
    renderBudgetOverview();
}

// Update summary cards
function updateSummaryCards() {
    const { income, expenses, balance } = calculateTotals();
    
    document.getElementById('totalIncome').textContent = `$${income.toFixed(2)}`;
    document.getElementById('totalExpenses').textContent = `$${expenses.toFixed(2)}`;
    document.getElementById('balance').textContent = `$${balance.toFixed(2)}`;
    
    // Update balance color
    const balanceEl = document.getElementById('balance');
    if (balance >= 0) {
        balanceEl.className = 'text-4xl font-bold text-blue-400';
    } else {
        balanceEl.className = 'text-4xl font-bold text-red-400';
    }
}

// Update filter category dropdown
function updateFilterCategoryDropdown() {
    const filterCategorySelect = document.getElementById('filterCategory');
    const currentValue = filterCategorySelect.value;
    
    filterCategorySelect.innerHTML = '<option value="all" class="bg-slate-800">All Categories</option>';
    
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.name;
        option.textContent = cat.name;
        option.className = 'bg-slate-800';
        filterCategorySelect.appendChild(option);
    });
    
    // Restore previous selection if it still exists
    if (currentValue && [...filterCategorySelect.options].some(opt => opt.value === currentValue)) {
        filterCategorySelect.value = currentValue;
    }
}

// Render transactions
function renderTransactions(transactionsToRender) {
    const container = document.getElementById('transactionsList');
    
    if (transactionsToRender.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 text-white/60">
                <p class="text-lg">No transactions found. Add your first transaction above! 🚀</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = transactionsToRender.map(transaction => {
        const date = new Date(transaction.date);
        const formattedDate = date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
        
        const typeColor = transaction.type === 'income' ? 'text-green-400' : 'text-red-400';
        const typeIcon = transaction.type === 'income' ? '📈' : '📉';
        const sign = transaction.type === 'income' ? '+' : '-';
        
        return `
            <div class="transaction-card glass-card p-4 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-all">
                <div class="flex items-center gap-4 flex-1">
                    <span class="text-3xl">${typeIcon}</span>
                    <div class="flex-1">
                        <h3 class="text-white font-semibold text-lg">${transaction.description}</h3>
                        <div class="flex items-center gap-3 mt-1">
                            <span class="category-badge text-white/80">${transaction.category}</span>
                            <span class="text-white/60 text-sm">${formattedDate}</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <span class="${typeColor} font-bold text-xl">${sign}$${transaction.amount.toFixed(2)}</span>
                    <button onclick="deleteTransaction(${transaction.id})" 
                            class="delete-btn px-3 py-2 bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition-all">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Render categories in modal
function renderCategories() {
    const container = document.getElementById('categoriesList');
    
    if (categories.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-white/60">
                <p>No categories yet. Add one above!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = categories.map(category => {
        const isDefault = defaultCategories.some(dc => dc.name === category.name);
        const typeLabel = category.type === 'income' ? '📈 Income' : '📉 Expense';
        
        return `
            <div class="glass-card p-4 rounded-lg flex items-center justify-between">
                <div class="flex-1">
                    <h4 class="text-white font-semibold">${category.name}</h4>
                    <div class="flex items-center gap-3 mt-1">
                        <span class="text-white/60 text-sm">${typeLabel}</span>
                        ${category.budget > 0 ? `<span class="text-white/60 text-sm">Budget: $${category.budget.toFixed(2)}</span>` : ''}
                    </div>
                </div>
                ${!isDefault ? `
                    <button onclick="deleteCategory('${category.name}')" 
                            class="px-3 py-2 bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition-all text-sm">
                        Delete
                    </button>
                ` : '<span class="text-white/40 text-sm">Default</span>'}
            </div>
        `;
    }).join('');
}

// Render budget overview
function renderBudgetOverview() {
    const container = document.getElementById('budgetOverview');
    
    const expenseCategories = categories.filter(cat => cat.type === 'expense' && cat.budget > 0);
    
    if (expenseCategories.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-8 text-white/60">
                <p>No budget categories set. Add budgets in the category manager!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = expenseCategories.map(category => {
        const spent = transactions
            .filter(t => t.type === 'expense' && t.category === category.name)
            .reduce((sum, t) => sum + t.amount, 0);
        
        const percentage = (spent / category.budget) * 100;
        const isOverBudget = percentage > 100;
        
        let progressColor = 'bg-green-500';
        if (percentage > 80) progressColor = 'bg-yellow-500';
        if (isOverBudget) progressColor = 'bg-red-500';
        
        return `
            <div class="glass-card p-4 rounded-xl">
                <div class="flex justify-between items-center mb-2">
                    <h4 class="text-white font-semibold">${category.name}</h4>
                    <span class="text-white/80 text-sm">${percentage.toFixed(0)}%</span>
                </div>
                <div class="mb-2">
                    <div class="w-full bg-white/10 rounded-full h-2">
                        <div class="progress-bar ${progressColor} h-2 rounded-full" style="width: ${Math.min(percentage, 100)}%"></div>
                    </div>
                </div>
                <div class="flex justify-between text-sm">
                    <span class="text-white/60">$${spent.toFixed(2)} spent</span>
                    <span class="text-white/60">of $${category.budget.toFixed(2)}</span>
                </div>
                ${isOverBudget ? '<p class="text-red-400 text-xs mt-2">⚠️ Over budget!</p>' : ''}
            </div>
        `;
    }).join('');
}

// Modal functions
function openCategoryModal() {
    document.getElementById('categoryModal').classList.add('show');
}

function closeCategoryModal() {
    document.getElementById('categoryModal').classList.remove('show');
}
