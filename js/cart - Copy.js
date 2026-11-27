// Cart functionality
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
});

function loadCartItems() {
    const container = document.getElementById('cart-items-container');
    const emptyCart = document.getElementById('empty-cart');
    const cart = getCart();
    
    if (container) {
        if (cart.length === 0) {
            container.classList.add('hidden');
            emptyCart.classList.remove('hidden');
        } else {
            container.classList.remove('hidden');
            emptyCart.classList.add('hidden');
            
            container.innerHTML = cart.map(course => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <i class="fas fa-${getCourseIcon(course.category)}"></i>
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${course.title}</h4>
                        <p class="cart-item-instructor">${course.instructor}</p>
                        <span class="cart-item-price">$${course.price}</span>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${course.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            `).join('');
        }
    }
    
    updateCartSummary();
}

function updateCartSummary() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, course) => sum + course.price, 0);
    const discount = cart.reduce((sum, course) => sum + (course.originalPrice - course.price), 0);
    const total = subtotal;
    
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (discountEl) discountEl.textContent = `-$${discount.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    
    // Update checkout button state
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value.trim().toUpperCase();
    
    // Simple coupon logic (in production, this would be server-side)
    const coupons = {
        'SAVE10': 0.10,
        'SAVE20': 0.20,
        'WELCOME': 0.15
    };
    
    if (coupons[couponCode]) {
        const cart = getCart();
        const subtotal = cart.reduce((sum, course) => sum + course.price, 0);
        const discountAmount = subtotal * coupons[couponCode];
        
        showNotification(`Coupon applied! You saved $${discountAmount.toFixed(2)}`, 'success');
        
        // Update discount display
        const discountEl = document.getElementById('discount');
        const totalEl = document.getElementById('total');
        
        if (discountEl) discountEl.textContent = `-$${discountAmount.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${(subtotal - discountAmount).toFixed(2)}`;
        
        // Store coupon in localStorage
        localStorage.setItem('coupon', JSON.stringify({
            code: couponCode,
            discount: coupons[couponCode]
        }));
    } else {
        showNotification('Invalid coupon code', 'error');
    }
}

function proceedToCheckout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'warning');
        return;
    }
    
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        showNotification('Please login to proceed to checkout', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
        return;
    }
    
    window.location.href = 'checkout.html';
}