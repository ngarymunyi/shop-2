function displayOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const summaryDiv = document.getElementById('order-summary');
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
        if (!summaryDiv) return;
    
    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            const products = data.products;
            let total = 0;
            let itemsList = '';
            
            cart.forEach(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                if (product) {
                    const itemTotal = product.price * cartItem.quantity;
                    total += itemTotal;
                    itemsList += `<li>${product.name} x ${cartItem.quantity} = $${itemTotal.toFixed(2)}</li>`;
                }
            });
            
            summaryDiv.innerHTML = `
                <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <h3>Order Summary</h3>
                        <ul>${itemsList || '<li>No items found</li>'}</ul>
                    <p><strong>Total: Kes${total.toFixed(2)}</strong></p>
                </div>
            `;
            
            window.totalAmount = total;
        });

        // handle fetch errors
        // (note: above promise chain will be rejected on network errors)
        // add a catch to notify the user
    
}

document.getElementById('checkout-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const paymentMethod = document.getElementById('payment-method').value;
    
    if (!fullname || !email || !phone || !address || !city) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const order = {
        orderId: 'ORD-' + Date.now(),
        customer: { fullname, email, phone, address, city },
        items: cart,
        paymentMethod: paymentMethod,
        total: window.totalAmount || 0,
        date: new Date().toISOString()
    };
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('cart', '[]');
    
        showAlert(`Order placed successfully! Your order ID is ${order.orderId}`, 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 3000);
});

function showAlert(message, type) {
    const alertDiv = document.getElementById('alert-message');
        if (!alertDiv) return;
    alertDiv.textContent = message;
    alertDiv.className = `alert alert-${type}`;
    alertDiv.style.display = 'block';
    
    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 5000);
}

if (document.getElementById('order-summary')) {
    displayOrderSummary();
}