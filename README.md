
# NgarryMunyi Merchants - E-Commerce Website

## Project Overview

This is a complete front-end e-commerce website that allows customers to browse products, add items to a shopping cart, update quantities, remove items, and place orders. The website uses browser local storage to persist cart data between page refreshes.

## Features

- Product listing page with 7 products
- Add to cart functionality
- Shopping cart with quantity controls (+/- buttons)
- Remove items from cart
- Checkout form with validation (name, email, phone, address, city)
- Order placement with unique order ID
- Cart total calculation
- Kenyan Shilling (KES) pricing with proper formatting
- Responsive design (works on desktop and mobile)

## Products Available

| Product | Price (KES) |
|---------|-------------|
| Wireless Headphones | 500 |
| Smart Watch | 1000 |
| Jordan 9 Shoes | 3,000 |
| Whiteboard Marker | 250 |
| Leather Wallet | 700 |
| Coffee Mug | 250 |
| Gaming Mouse | 1,500 |

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, responsive design)
- JavaScript (ES6)
- JSON for product data storage
- LocalStorage API for cart persistence

## Project Structure

ngarymunyi-merchants/
├── index.html          # Homepage with featured products
├── products.html       # All products page
├── cart.html           # Shopping cart page
├── checkout.html       # Order checkout form
├── css/
│   └── style.css       # All styling
├── js/
│   ├── products.js     # Product loading and cart functions
│   ├── cart.js         # Cart display and management
│   └── checkout.js     # Order processing
└── data/
└── products.json   # Product database

  ## How to Run Locally

### Option 1: Using Live Server (Recommended)
1. Open the project in VS Code
2. Install the "Live Server" extension
3. Right-click index.html → "Open with Live Server"

### Option 2: Using Python
```bash
cd ngarymunyi-merchants
python -m http.server 8000
## Team Members & Contributions

| Name | Role | Contributions |
| :--- | :--- | :--- |
| Julius Munyi | Project Lead & Developer | Created the full website structure, wrote all JavaScript functionality, integrated local storage, and deployed the site. |
| Edgar Muhando | Front-end Assistant | Assisted with CSS styling, implemented responsive design, and sourced product images. |
| Dominic Muthui | Data Manager | Managed the product JSON file, performed testing, and fixed bugs. 

## Project Creator

*Name:* [Julius Munyi]
*Course:* [Computer Science]
*Institution:* University of Eldoret
*Date:* June 2025
