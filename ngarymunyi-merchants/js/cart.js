// Load and display cart items
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const container = document.getElementById('cart-container');
    
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 50px;">Your cart is empty. <a href="products.html">Continue shopping</a></p>';
        document.getElementById('cart-summary').innerHTML = '';
        document.getElementById('checkout-btn').style.display = 'none';
        return;
    }
    
    document.getElementById('checkout-btn').style.display = 'inline-block';
    
    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            const products = data.products;
            let cartItems = '';
            let total = 0;
            
            cart.forEach(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                if (product) {
                    const itemTotal = product.price * cartItem.quantity;
                    total += itemTotal;
                    cartItems += `
                        <tr>
                            <td><img src="${product.image}" width="50" alt="${product.name}"></td>
                            <td>${product.name}</td>
                            <td>Kes ${product.price.toLocaleString()}</td>
                            <td>
                                <button onclick="updateQuantity(${product.id}, ${cartItem.quantity - 1})">-</button>
                                ${cartItem.quantity}
                                <button onclick="updateQuantity(${product.id}, ${cartItem.quantity + 1})">+</button>
                            </td>
                            <td>Kes ${itemTotal.toLocaleString()}</td>
                            <td><button onclick="removeItem(${product.id})">Remove</button></td>
                        </tr>
                    `;
                }
            });
            
            container.innerHTML = `
                <table class="cart-table">
                    <thead>
                        <tr><th>Product</th><th>Name</th><th>Price</th><th>Quantity</th><th>Total</th><th></th></tr>
                    </thead>
                    <tbody>${cartItems}</tbody>
                </table>
            `;
            
            document.getElementById('cart-summary').innerHTML = `
                <h3>Cart Summary</h3>
                <p>Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
                <p>Total Amount: <strong>kes ${total.toLocaleString()}</strong></p>
            `;
        });
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeItem(productId);
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCountDisplay();
    }
}

function removeItem(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCountDisplay();
}

if (document.getElementById('cart-container')) {
    loadCart();
}