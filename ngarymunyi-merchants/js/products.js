// Load and display all products
function loadProducts() {
    fetch('../data/products.json')
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('products-container');
            if (container) {
                container.innerHTML = data.products.map(product => `
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <p class="price">Kes ${product.price.toLocaleString()}</p>
                        <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    </div>
                `).join('');
            }
        })
        .catch(error => console.error('Error loading products:', error));
}

// Add product to cart
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCountDisplay();
    alert('Product added to cart!');
}

// Update cart count in header
function updateCartCountDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        if (el) el.textContent = count;
    });
}

// Load products when page loads
if (document.getElementById('products-container')) {
    loadProducts();
}