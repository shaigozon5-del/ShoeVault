/* --- JAVASCRIPT LOGIC --- */

// 1. Product Data (Array of objects)
const products = [
    {
        id: 1,
        name: "Nike Air Red",
        price: 120,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Adidas Ultraboost",
        price: 180,
        image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Converse Classic",
        price: 60,
        image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Puma Running",
        price: 95,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "Vans Sk8 High",
        price: 75,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Nike Jordan",
        price: 200,
        image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
];

// 2. Initialize empty cart
let cart = [];

// 3. Load products when page opens
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

// 4. Function to render products to HTML
function renderProducts() {
    const productGrid = document.getElementById('product-grid');
    
    const productsHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    productGrid.innerHTML = productsHTML;
}

// 5. Function to add item to cart
function addToCart(id) {
    // Find the product in the array
    const product = products.find(p => p.id === id);
    
    // Add to cart array
    cart.push(product);
    
    // Update the UI
    updateCartUI();
}

// 6. Function to update cart display
function updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const countSpan = document.getElementById('cart-count');
    const totalSpan = document.getElementById('total-price');

    // Update count number
    countSpan.innerText = cart.length;

    // Calculate total price
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalSpan.innerText = total;

    // Render cart items list
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        const cartHTML = cart.map((item, index) => `
            <li class="cart-item">
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">$${item.price}</span>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </li>
        `).join('');
        
        cartContainer.innerHTML = `<ul>${cartHTML}</ul>`;
    }
}

// 7. Function to remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// 8. Function to open/close cart sidebar
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// 9. Function for checkout
function checkout() {
    if (cart.length > 0) {
        const total = document.getElementById('total-price').innerText;
        alert(`Thank you for your purchase!\n\nTotal Paid: $${total}`);
        
        // Empty the cart
        cart = [];
        updateCartUI();
        
        // Close the cart
        toggleCart();
    } else {
        alert('Your cart is empty! Please add some shoes first.');
    }
}
