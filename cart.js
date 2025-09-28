let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartCount();
});

// Load cart items
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
        totalPriceElement.textContent = '0.00';
        return;
    }
    
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        const cartItem = `
            <div class="cart-item">
                <div class="cart-item-image">
                    <div style="width:100px; height:100px; background:#f8f9fa; display:flex; align-items:center; justify-content:center;">
                        ${item.name}
                    </div>
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>$${item.price} each</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>Qty: ${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button style="margin-left: 10px; background: #e74c3c;" class="quantity-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                    <p>Total: $${itemTotal.toFixed(2)}</p>
                </div>
            </div>
        `;
        
        cartItemsContainer.innerHTML += cartItem;
    });
    
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCartItems();
            updateCartCount();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert('Thank you for your purchase! This is a demo store.');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}