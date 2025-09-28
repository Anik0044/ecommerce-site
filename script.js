// Step 1: Product data - All National Team Jerseys with Player Pictures
const products = [
    // Argentina - Messi
    {
        id: 1,
        name: "Argentina Home Jersey 2024",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1643208589886-9dc12bb9cc9c?w=400&h=500&fit=crop",
        description: "Official Argentina Home Jersey - World Cup Winners",
        team: "argentina",
        player: "Lionel Messi",
        number: "10",
        color: "linear-gradient(45deg, #74b9ff, #0984e3)",
        playerImage: "https://images.unsplash.com/photo-1643208589886-9dc12bb9cc9c?w=200&h=200&fit=crop&crop=face"
    },

    // Brazil - Neymar
    {
        id: 2,
        name: "Brazil Home Jersey 2024",
        price: 84.99,
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=500&fit=crop",
        description: "Official Brazil Home Jersey - Neymar Jr #10",
        team: "brazil",
        player: "Neymar Jr",
        number: "10",
        color: "linear-gradient(45deg, #fddb27, #00a859)",
        playerImage: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=200&h=200&fit=crop&crop=face"
    },

    // Portugal - Ronaldo
    {
        id: 3,
        name: "Portugal Home Jersey 2024",
        price: 87.99,
        image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=400&h=500&fit=crop",
        description: "Official Portugal Home Jersey - Cristiano Ronaldo #7",
        team: "portugal",
        player: "Cristiano Ronaldo",
        number: "7",
        color: "linear-gradient(45deg, #c00, #006600)",
        playerImage: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=200&h=200&fit=crop&crop=face"
    },

    // France - Mbappé
    {
        id: 4,
        name: "France Home Jersey 2024",
        price: 91.99,
        image: "https://images.unsplash.com/photo-1594736797933-d0401ba94693?w=400&h=500&fit=crop",
        description: "Official France Home Jersey - Kylian Mbappé #10",
        team: "france",
        player: "Kylian Mbappé",
        number: "10",
        color: "linear-gradient(45deg, #0d5ca6, #ed2939)",
        playerImage: "https://images.unsplash.com/photo-1594736797933-d0401ba94693?w=200&h=200&fit=crop&crop=face"
    },

    // England - Kane
    {
        id: 5,
        name: "England Home Jersey 2024",
        price: 88.99,
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=500&fit=crop",
        description: "Official England Home Jersey - Harry Kane #9",
        team: "england",
        player: "Harry Kane",
        number: "9",
        color: "linear-gradient(45deg, #cf0a2c, #ffffff)",
        playerImage: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=200&h=200&fit=crop&crop=face"
    },

    // Spain - Gavi
    {
        id: 6,
        name: "Spain Home Jersey 2024",
        price: 85.99,
        image: "https://images.unsplash.com/photo-1594736797933-d0401ba94693?w=400&h=500&fit=crop",
        description: "Official Spain Home Jersey - Gavi #9",
        team: "spain",
        player: "Gavi",
        number: "9",
        color: "linear-gradient(45deg, #c60b1e, #fbb500)",
        playerImage: "https://images.unsplash.com/photo-1594736797933-d0401ba94693?w=200&h=200&fit=crop&crop=face"
    },

    // Germany - Müller
    {
        id: 7,
        name: "Germany Home Jersey 2024",
        price: 86.99,
        image: "https://images.unsplash.com/photo-1643208589886-9dc12bb9cc9c?w=400&h=500&fit=crop",
        description: "Official Germany Home Jersey - Thomas Müller #13",
        team: "germany",
        player: "Thomas Müller",
        number: "13",
        color: "linear-gradient(45deg, #000000, #dd0000)",
        playerImage: "https://images.unsplash.com/photo-1643208589886-9dc12bb9cc9c?w=200&h=200&fit=crop&crop=face"
    },

    // Italy - Verratti
    {
        id: 8,
        name: "Italy Home Jersey 2024",
        price: 86.99,
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=500&fit=crop",
        description: "Official Italy Home Jersey - Marco Verratti #6",
        team: "italy",
        player: "Marco Verratti",
        number: "6",
        color: "linear-gradient(45deg, #008c45, #ffffff)",
        playerImage: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=200&h=200&fit=crop&crop=face"
    },

    // Netherlands - Van Dijk
    {
        id: 9,
        name: "Netherlands Home Jersey 2024",
        price: 85.99,
        image: "https://images.unsplash.com/photo-1594736797933-d0401ba94693?w=400&h=500&fit=crop",
        description: "Official Netherlands Home Jersey - Virgil van Dijk #4",
        team: "netherlands",
        player: "Virgil van Dijk",
        number: "4",
        color: "linear-gradient(45deg, #f36c21, #ffffff)",
        playerImage: "https://images.unsplash.com/photo-1594736797933-d0401ba94693?w=200&h=200&fit=crop&crop=face"
    },

    // Belgium - De Bruyne
    {
        id: 10,
        name: "Belgium Home Jersey 2024",
        price: 84.99,
        image: "https://images.unsplash.com/photo-1643208589886-9dc12bb9cc9c?w=400&h=500&fit=crop",
        description: "Official Belgium Home Jersey - Kevin De Bruyne #7",
        team: "belgium",
        player: "Kevin De Bruyne",
        number: "7",
        color: "linear-gradient(45deg, #e30613, #fae042)",
        playerImage: "https://images.unsplash.com/photo-1643208589886-9dc12bb9cc9c?w=200&h=200&fit=crop&crop=face"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Show home section by default
    showSection('home');
    loadProducts();
    updateCartCount();
});

// Show specific section and hide others
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show the selected section
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }
    
    // If showing cart, load cart items
    if (sectionId === 'cart') {
        loadCartItems();
    }
}

// Step 2: Load products into the page with player images
function loadProducts() {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';

    products.forEach(product => {
        const productCard = `
            <div class="product-card">
                <div class="product-image-with-player">
                    <div class="jersey-display" style="background: ${product.color};">
                        <div class="jersey-number-large">${product.number}</div>
                        <div class="player-name-large">${product.player.split(' ')[0].toUpperCase()}</div>
                        <div class="team-name">${getTeamName(product.team)}</div>
                    </div>
                    <div class="player-photo">
                        <img src="${product.playerImage}" alt="${product.player}" class="player-img">
                        <div class="player-info-overlay">
                            <div class="player-name-overlay">${product.player}</div>
                            <div class="player-number-overlay">#${product.number}</div>
                        </div>
                    </div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="player-info">${product.player} #${product.number}</p>
                    <p class="team-info">${getFullTeamName(product.team)} National Team</p>
                    <div class="product-price">$${product.price}</div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        productsContainer.innerHTML += productCard;
    });
}

// Helper function to get team display name
function getTeamName(team) {
    const teamNames = {
        'argentina': 'ARGENTINA',
        'brazil': 'BRAZIL', 
        'spain': 'SPAIN',
        'france': 'FRANCE',
        'germany': 'GERMANY',
        'portugal': 'PORTUGAL',
        'england': 'ENGLAND',
        'italy': 'ITALY',
        'netherlands': 'NETHERLANDS',
        'belgium': 'BELGIUM'
    };
    return teamNames[team] || team.toUpperCase();
}

// Helper function to get full team name
function getFullTeamName(team) {
    const fullNames = {
        'argentina': 'Argentina',
        'brazil': 'Brazil',
        'spain': 'Spain', 
        'france': 'France',
        'germany': 'Germany',
        'portugal': 'Portugal',
        'england': 'England',
        'italy': 'Italy',
        'netherlands': 'Netherlands', 
        'belgium': 'Belgium'
    };
    return fullNames[team] || team;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`✅ ${product.name} added to cart!`);
}

// Load cart items
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; font-size: 1.2rem; color: #7f8c8d;">Your cart is empty</p>';
        totalPriceElement.textContent = '0.00';
        return;
    }
    
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        const cartItem = `
            <div class="cart-item-with-player">
                <div class="cart-player-image">
                    <img src="${item.playerImage}" alt="${item.player}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="player-info">${item.player} #${item.number}</p>
                    <p>$${item.price} each</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>Qty: ${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button style="margin-left: 10px; background: #e74c3c;" class="quantity-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                    <p><strong>Total: $${itemTotal.toFixed(2)}</strong></p>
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
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    if (confirm(`Confirm purchase of $${totalPrice.toFixed(2)}?`)) {
        alert('🎉 Thank you for your purchase! This is a demo store.');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
        showSection('home');
    }
}

// Search functionality
function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        loadProducts();
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.team.toLowerCase().includes(searchTerm) ||
        product.player.toLowerCase().includes(searchTerm)
    );
    
    displaySearchResults(filteredProducts, searchTerm);
}

function displaySearchResults(filteredProducts, searchTerm) {
    const productsContainer = document.getElementById('products-container');
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #7f8c8d;">
                <h3>No jerseys found for "${searchTerm}"</h3>
                <p>Try searching with different keywords</p>
                <button class="cta-button" onclick="clearSearch()" style="margin-top: 1rem;">Show All Jerseys</button>
            </div>
        `;
        return;
    }
    
    productsContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; margin-bottom: 2rem;">
            <h3>Search Results for "${searchTerm}" (${filteredProducts.length} found)</h3>
        </div>
    `;
    
    filteredProducts.forEach(product => {
        const productCard = `
            <div class="product-card">
                <div class="product-image-with-player">
                    <div class="jersey-display" style="background: ${product.color};">
                        <div class="jersey-number-large">${product.number}</div>
                        <div class="player-name-large">${product.player.split(' ')[0].toUpperCase()}</div>
                        <div class="team-name">${getTeamName(product.team)}</div>
                    </div>
                    <div class="player-photo">
                        <img src="${product.playerImage}" alt="${product.player}" class="player-img">
                        <div class="player-info-overlay">
                            <div class="player-name-overlay">${product.player}</div>
                            <div class="player-number-overlay">#${product.number}</div>
                        </div>
                    </div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="player-info">${product.player} #${product.number}</p>
                    <p class="team-info">${getFullTeamName(product.team)} National Team</p>
                    <div class="product-price">$${product.price}</div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        productsContainer.innerHTML += productCard;
    });
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    loadProducts();
}

// Enter key support for search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});