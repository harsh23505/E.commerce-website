// Checkout functionality
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutItems();
    setupPaymentMethodToggle();
    prefillUserInfo();
    
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        showNotification('Please login to continue', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
    
    // Check if cart is empty
    const cart = getCart();
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'warning');
        setTimeout(() => {
            window.location.href = 'courses.html';
        }, 1000);
    }
});

function loadCheckoutItems() {
    const container = document.getElementById('checkout-items');
    const cart = getCart();
    
    if (container) {
        container.innerHTML = cart.map(course => `
            <div class="checkout-item">
                <span>${course.title}</span>
                <span>$${course.price}</span>
            </div>
        `).join('');
    }
    
    updateCheckoutSummary();
}

function updateCheckoutSummary() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, course) => sum + course.price, 0);
    
    // Check for coupon
    const coupon = JSON.parse(localStorage.getItem('coupon'));
    let discount = 0;
    if (coupon) {
        discount = subtotal * coupon.discount;
    }
    
    const total = subtotal - discount;
    
    const subtotalEl = document.getElementById('checkout-subtotal');
    const discountEl = document.getElementById('checkout-discount');
    const totalEl = document.getElementById('checkout-total');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (discountEl) discountEl.textContent = `-$${discount.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    const cardPayment = document.getElementById('card-payment');
    const paypalPayment = document.getElementById('paypal-payment');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardPayment.classList.remove('hidden');
                paypalPayment.classList.add('hidden');
            } else {
                cardPayment.classList.add('hidden');
                paypalPayment.classList.remove('hidden');
            }
        });
    });
}

function prefillUserInfo() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.value = user.email;
        }
        
        const nameParts = user.name.split(' ');
        const firstNameInput = document.getElementById('first-name');
        const lastNameInput = document.getElementById('last-name');
        
        if (firstNameInput && nameParts[0]) {
            firstNameInput.value = nameParts[0];
        }
        if (lastNameInput && nameParts[1]) {
            lastNameInput.value = nameParts.slice(1).join(' ');
        }
    }
}

function handleCheckout(event) {
    event.preventDefault();
    
    // Get form data
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const zip = document.getElementById('zip').value;
    const country = document.getElementById('country').value;
    
    // Validation
    if (!firstName || !lastName || !email || !address || !city || !state || !zip) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('card-number').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        
        if (!cardNumber || !expiry || !cvv) {
            showNotification('Please fill in card details', 'error');
            return;
        }
    }
    
    // Simulate payment processing
    showNotification('Processing payment...', 'info');
    
    setTimeout(() => {
        // Payment successful
        completePurchase();
    }, 2000);
}

function completePurchase() {
    const cart = getCart();
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (user) {
        // Add purchased courses to user's account
        const purchasedCourseIds = cart.map(course => course.id);
        user.purchasedCourses = [...(user.purchasedCourses || []), ...purchasedCourseIds];
        
        // Update user in localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = user;
            localStorage.setItem('users', JSON.stringify(users));
        }
        localStorage.setItem('user', JSON.stringify(user));
        
        // Clear cart
        localStorage.removeItem('cart');
        localStorage.removeItem('coupon');
        
        // Show success message
        showNotification('Purchase successful! Courses added to your dashboard.', 'success');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}