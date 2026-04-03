const categories = ['housing', 'food', 'transportation', 'education', 'lifestyle', 'subscription', 'pets'];
let cart = [];

// Initialize Category Cards
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('categoryContainer');
    categories.forEach(cat => {
        container.innerHTML += `
            <div class="col-md-6">
                <div class="card p-3 shadow-sm category-card">
                    <h6 class="text-capitalize fw-bold text-primary">${cat}</h6>
                    <div class="input-group">
                        <input id="${cat}Name" class="form-control form-control-sm" placeholder="Item">
                        <input id="${cat}Amount" type="number" class="form-control form-control-sm" placeholder="₱">
                        <button class="btn btn-primary btn-sm" onclick="addToCart('${cat}')">Add</button>
                    </div>
                </div>
            </div>`;
    });
});

function addToCart(category) {
    const nameInput = document.getElementById(`${category}Name`);
    const amountInput = document.getElementById(`${category}Amount`);
    
    const name = nameInput.value;
    const amount = parseFloat(amountInput.value);

    if (!name || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid item and amount.");
        return;
    }

    cart.push({ name, amount, category });
    nameInput.value = "";
    amountInput.value = "";
    
    renderCart();
}

function renderCart() {
    const body = document.getElementById('cartTableBody');
    const totalDisp = document.getElementById('cartTotalText');
    body.innerHTML = "";
    
    let total = 0;
    cart.forEach(item => {
        total += item.amount;
        body.innerHTML += `<tr><td>${item.name}</td><td class="small text-muted text-capitalize">${item.category}</td><td>₱${item.amount.toFixed(2)}</td></tr>`;
    });
    
    totalDisp.innerText = total.toFixed(2);
    recalculateTopSummary();
}

function recalculateTopSummary() {
    const income = parseFloat(document.getElementById("income").value) || 0;
    const percent = parseFloat(document.getElementById("savingsPercent").value) || 0;
    
    const cartTotal = cart.reduce((sum, i) => sum + i.amount, 0);
    const savingsPesos = income * (percent / 100);
    const remaining = income - cartTotal - savingsPesos;
    
    document.getElementById("totalExpenses").value = cartTotal.toFixed(2);
    document.getElementById("remaining").value = remaining.toFixed(2);
}

// NEW: This function handles the transfer to PHP
function submitToPHP() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const income = document.getElementById("income").value;
    const spending = document.getElementById("totalExpenses").value;
    const percent = parseFloat(document.getElementById("savingsPercent").value) || 0;
    const savings = (parseFloat(income) * (percent / 100)).toFixed(2);
    const remaining = document.getElementById("remaining").value;

    // Set values into the hidden form fields
    document.getElementById("formIncome").value = income;
    document.getElementById("formSpending").value = spending;
    document.getElementById("formSavings").value = savings;
    document.getElementById("formRemaining").value = remaining;

    // Submit the form
    document.getElementById("budgetForm").submit();
}

// Update totals when top inputs change
document.getElementById("income").addEventListener("input", recalculateTopSummary);
document.getElementById("savingsPercent").addEventListener("input", recalculateTopSummary);