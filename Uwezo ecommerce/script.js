// Sample product data
const products = [
    // Electronics Category
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: "KSh 150,000",
        category: "electronics",
        description: "Latest Apple smartphone with advanced features",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Samsung 4K Smart TV",
        price: "KSh 85,000",
        category: "electronics",
        description: "55-inch Ultra HD Smart Television",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop"
    },
    {
        id: 13,
        name: "MacBook Air M2",
        price: "KSh 180,000",
        category: "electronics",
        description: "Ultra-thin laptop with M2 chip",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop"
    },
    {
        id: 14,
        name: "Sony WH-1000XM5",
        price: "KSh 45,000",
        category: "electronics",
        description: "Noise-canceling wireless headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
    },
    {
        id: 15,
        name: "iPad Pro 12.9",
        price: "KSh 120,000",
        category: "electronics",
        description: "Professional tablet with M2 chip",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop"
    },
    {
        id: 16,
        name: "Gaming Console PS5",
        price: "KSh 75,000",
        category: "electronics",
        description: "Next-gen gaming console",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=300&fit=crop"
    },
    {
        id: 17,
        name: "Digital Camera Canon",
        price: "KSh 95,000",
        category: "electronics",
        description: "Professional DSLR camera",
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop"
    },
    {
        id: 18,
        name: "Bluetooth Speaker JBL",
        price: "KSh 8,500",
        category: "electronics",
        description: "Portable waterproof speaker",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop"
    },

    // Fashion Category
    {
        id: 3,
        name: "Designer Leather Jacket",
        price: "KSh 12,500",
        category: "fashion",
        description: "Premium quality leather jacket",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Nike Air Max Sneakers",
        price: "KSh 18,000",
        category: "fashion",
        description: "Comfortable sports shoes for daily wear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
    },
    {
        id: 19,
        name: "Designer Handbag",
        price: "KSh 25,000",
        category: "fashion",
        description: "Luxury leather handbag",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop"
    },
    {
        id: 20,
        name: "Formal Suit Set",
        price: "KSh 35,000",
        category: "fashion",
        description: "Professional business suit",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=300&fit=crop"
    },
    {
        id: 21,
        name: "Designer Sunglasses",
        price: "KSh 15,000",
        category: "fashion",
        description: "UV protection luxury eyewear",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop"
    },
    {
        id: 22,
        name: "Silk Evening Dress",
        price: "KSh 28,000",
        category: "fashion",
        description: "Elegant formal evening dress",
        image: "https://images.unsplash.com/photo-1566479179817-c0b60da78e76?w=400&h=300&fit=crop"
    },
    {
        id: 23,
        name: "Luxury Watch",
        price: "KSh 45,000",
        category: "fashion",
        description: "Swiss-made automatic watch",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop"
    },
    {
        id: 24,
        name: "Winter Coat",
        price: "KSh 22,000",
        category: "fashion",
        description: "Warm winter overcoat",
        image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop"
    },

    // Home & Garden Category
    {
        id: 5,
        name: "Coffee Maker Deluxe",
        price: "KSh 25,000",
        category: "home",
        description: "Professional grade coffee making machine",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Garden Tool Set",
        price: "KSh 8,500",
        category: "home",
        description: "Complete gardening tools collection",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
    },
    {
        id: 25,
        name: "Smart Home System",
        price: "KSh 55,000",
        category: "home",
        description: "Complete home automation kit",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
    },
    {
        id: 26,
        name: "Premium Sofa Set",
        price: "KSh 85,000",
        category: "home",
        description: "Luxury 3-piece living room set",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
    },
    {
        id: 27,
        name: "Kitchen Appliance Set",
        price: "KSh 65,000",
        category: "home",
        description: "Complete modern kitchen appliances",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"
    },
    {
        id: 28,
        name: "Dining Table Set",
        price: "KSh 45,000",
        category: "home",
        description: "6-seater wooden dining set",
        image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&h=300&fit=crop"
    },
    {
        id: 29,
        name: "Air Purifier HEPA",
        price: "KSh 18,000",
        category: "home",
        description: "Advanced air filtration system",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
    },
    {
        id: 30,
        name: "Bedroom Set Luxury",
        price: "KSh 95,000",
        category: "home",
        description: "Complete bedroom furniture set",
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&h=300&fit=crop"
    },

    // Books Category
    {
        id: 7,
        name: "Business Strategy Book",
        price: "KSh 2,500",
        category: "books",
        description: "Learn modern business strategies",
        image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Programming Guide",
        price: "KSh 3,200",
        category: "books",
        description: "Complete web development handbook",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop"
    },
    {
        id: 31,
        name: "Novel Collection Set",
        price: "KSh 4,500",
        category: "books",
        description: "Bestselling fiction novels collection",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
    },
    {
        id: 32,
        name: "Self-Help Masterclass",
        price: "KSh 2,800",
        category: "books",
        description: "Personal development guide",
        image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=300&fit=crop"
    },
    {
        id: 33,
        name: "Cooking Recipe Book",
        price: "KSh 3,500",
        category: "books",
        description: "International cuisine recipes",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop"
    },
    {
        id: 34,
        name: "History Encyclopedia",
        price: "KSh 5,200",
        category: "books",
        description: "Complete world history guide",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
    },
    {
        id: 35,
        name: "Science Textbook",
        price: "KSh 4,800",
        category: "books",
        description: "Advanced physics and chemistry",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=300&fit=crop"
    },
    {
        id: 36,
        name: "Children's Story Books",
        price: "KSh 3,000",
        category: "books",
        description: "Educational stories for kids",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
    },

    // Sports Category
    {
        id: 9,
        name: "Yoga Mat Premium",
        price: "KSh 4,500",
        category: "sports",
        description: "Non-slip exercise mat for fitness",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Football Official Size",
        price: "KSh 3,500",
        category: "sports",
        description: "FIFA approved soccer ball",
        image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop"
    },
    {
        id: 37,
        name: "Gym Equipment Set",
        price: "KSh 55,000",
        category: "sports",
        description: "Complete home gym setup",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop"
    },
    {
        id: 38,
        name: "Tennis Racket Pro",
        price: "KSh 12,000",
        category: "sports",
        description: "Professional tennis racket",
        image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop"
    },
    {
        id: 39,
        name: "Basketball Official",
        price: "KSh 4,200",
        category: "sports",
        description: "NBA standard basketball",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop"
    },
    {
        id: 40,
        name: "Swimming Gear Set",
        price: "KSh 8,500",
        category: "sports",
        description: "Complete swimming equipment",
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=300&fit=crop"
    },
    {
        id: 41,
        name: "Cycling Helmet",
        price: "KSh 6,500",
        category: "sports",
        description: "Safety helmet for cycling",
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop"
    },
    {
        id: 42,
        name: "Running Shoes Elite",
        price: "KSh 22,000",
        category: "sports",
        description: "Professional running footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
    },

    // Beauty Category
    {
        id: 11,
        name: "Skincare Set Luxury",
        price: "KSh 15,000",
        category: "beauty",
        description: "Complete anti-aging skincare routine",
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Makeup Kit Professional",
        price: "KSh 22,000",
        category: "beauty",
        description: "Professional grade cosmetics collection",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop"
    },
    {
        id: 43,
        name: "Hair Care Set Premium",
        price: "KSh 12,000",
        category: "beauty",
        description: "Salon-quality hair treatment",
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop"
    },
    {
        id: 44,
        name: "Perfume Collection",
        price: "KSh 18,000",
        category: "beauty",
        description: "Designer fragrance collection",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop"
    },
    {
        id: 45,
        name: "Nail Art Kit",
        price: "KSh 8,500",
        category: "beauty",
        description: "Professional nail care set",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=300&fit=crop"
    },
    {
        id: 46,
        name: "Facial Treatment Mask",
        price: "KSh 5,500",
        category: "beauty",
        description: "Hydrating face mask collection",
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop"
    },
    {
        id: 47,
        name: "Organic Body Care",
        price: "KSh 9,500",
        category: "beauty",
        description: "Natural body care products",
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=300&fit=crop"
    },
    {
        id: 48,
        name: "Makeup Brushes Set",
        price: "KSh 7,200",
        category: "beauty",
        description: "Professional makeup brush collection",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop"
    }
];

let currentProducts = [...products];
let cart = [];
let cartTotal = 0;

// Admin data structures
let salesHistory = [];
let customers = {};
let isAdminLoggedIn = false;
let currentLoggedInUser = null; // Track currently logged in user

// Admin credentials (in real app, this would be server-side)
const adminCredentials = {
    username: 'admin',
    password: 'admin123'
};

// User orders storage (linked to email/phone)
let userOrders = {};

// Registered users storage (tracks which users have created accounts)
let registeredUsers = {};

// Generate sample sales data for demo
function generateSampleSalesData() {
    const sampleCustomers = [
        { name: 'John Kamau', phone: '+254712345678' },
        { name: 'Mary Wanjiku', phone: '+254723456789' },
        { name: 'Peter Ochieng', phone: '+254734567890' },
        { name: 'Grace Muthoni', phone: '+254745678901' },
        { name: 'David Kiprop', phone: '+254756789012' },
        { name: 'Sarah Akinyi', phone: '+254767890123' }
    ];

    // Generate random sales over the past 30 days
    for (let i = 0; i < 25; i++) {
        const customer = sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];
        const randomProducts = [];
        const numProducts = Math.floor(Math.random() * 3) + 1;
        
        for (let j = 0; j < numProducts; j++) {
            const product = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;
            randomProducts.push({
                ...product,
                quantity: quantity
            });
        }

        const total = randomProducts.reduce((sum, item) => {
            const price = parseFloat(item.price.replace('KSh ', '').replace(',', ''));
            return sum + (price * item.quantity);
        }, 0);

        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));

        const statuses = ['pending', 'processing', 'shipped', 'delivered'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

        const sale = {
            id: 'ORD' + (1000 + i),
            customer: customer.name,
            phone: customer.phone,
            products: randomProducts,
            total: total,
            date: date,
            status: randomStatus,
            trackingNumber: 'TRK' + Math.random().toString(36).substring(2, 11).toUpperCase()
        };

        salesHistory.push(sale);

        // Update customer data
        if (!customers[customer.phone]) {
            customers[customer.phone] = {
                name: customer.name,
                phone: customer.phone,
                orders: 0,
                totalSpent: 0,
                lastOrder: date
            };
        }
        customers[customer.phone].orders += 1;
        customers[customer.phone].totalSpent += total;
        if (date > customers[customer.phone].lastOrder) {
            customers[customer.phone].lastOrder = date;
        }
    }

    // Sort sales by date (newest first)
    salesHistory.sort((a, b) => b.date - a.date);
}

// Load products on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(currentProducts);
    updateCartDisplay();
    generateSampleSalesData(); // Generate sample data for demo
    
    // Restore user session from localStorage if available
    restoreUserSession();
});

// Display products
function displayProducts(productsToShow) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 0;">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price}</div>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Filter products by category
function filterProducts(category) {
    const filtered = products.filter(product => product.category === category);
    displayProducts(filtered);
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Add to cart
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
    
    updateCartDisplay();
    
    // Show feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Added!';
    btn.style.background = '#4CAF50';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 1500);
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Update cart items
    cartItems.innerHTML = '';
    cartTotal = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div style="text-align: center; padding: 2rem; color: #666;">Your cart is empty</div>';
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        
        cart.forEach(item => {
            const price = parseFloat(item.price.replace(/[^0-9]/g, ''));
            const itemTotal = price * item.quantity;
            cartTotal += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    totalAmount.textContent = `Total: KSh ${cartTotal.toLocaleString()}`;
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('open');
}

// Open payment modal
function openPaymentModal() {
    if (cart.length === 0) return;
    
    const paymentModal = document.getElementById('paymentModal');
    const paymentSummary = document.getElementById('paymentSummary');
    
    // Generate payment summary
    let summaryHTML = '';
    cart.forEach(item => {
        const price = parseFloat(item.price.replace(/[^0-9]/g, ''));
        const itemTotal = price * item.quantity;
        summaryHTML += `
            <div class="summary-item">
                <span>${item.name} (x${item.quantity})</span>
                <span>KSh ${itemTotal.toLocaleString()}</span>
            </div>
        `;
    });
    
    summaryHTML += `
        <div class="summary-item summary-total">
            <span>Total Amount</span>
            <span>KSh ${cartTotal.toLocaleString()}</span>
        </div>
    `;
    
    paymentSummary.innerHTML = summaryHTML;
    paymentModal.style.display = 'block';
}

// Close payment modal
function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
    document.getElementById('paymentStatus').style.display = 'none';
    document.getElementById('phoneNumber').value = '';
}

// Process M-Pesa payment
function processPayment() {
    const phoneNumber = document.getElementById('phoneNumber').value;
    const payBtn = document.getElementById('payBtn');
    const paymentStatus = document.getElementById('paymentStatus');
    
    if (!phoneNumber || phoneNumber.length !== 11) {
        showPaymentStatus('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    // Validate that it starts with 7, 1, or 0
    if (!phoneNumber.match(/^[710]/)) {
        showPaymentStatus('Phone number must start with 7, 1, or 0', 'error');
        return;
    }
    
    // Disable button and show loading
    payBtn.disabled = true;
    payBtn.innerHTML = '<span class="loading-spinner"></span>Processing Payment...';
    
    // Simulate M-Pesa payment process
    showPaymentStatus('Sending M-Pesa prompt to +254' + phoneNumber + '...', 'pending');
    
    setTimeout(() => {
        // Simulate successful payment
        showPaymentStatus('Payment successful! Your order has been confirmed.', 'success');
        payBtn.innerHTML = 'Payment Completed ✓';
        
        // Add sale to admin tracking
        const customerPhone = '+254' + phoneNumber;
        const customerName = currentLoggedInUser ? currentLoggedInUser.email.split('@')[0] : 'Customer ' + phoneNumber.substring(0, 3) + '***';
        
        const sale = {
            id: 'ORD' + Date.now(),
            customer: customerName,
            phone: customerPhone,
            products: [...cart],
            total: cartTotal,
            date: new Date(),
            status: 'pending', // Start as pending, can be updated to processing/shipped/completed
            trackingNumber: 'TRK' + Math.random().toString(36).substring(2, 11).toUpperCase()
        };

        salesHistory.unshift(sale); // Add to beginning of array
        
        // Save order for logged-in user
        if (currentLoggedInUser) {
            if (!userOrders[currentLoggedInUser.email]) {
                userOrders[currentLoggedInUser.email] = [];
            }
            userOrders[currentLoggedInUser.email].unshift(sale);
        }

        // Update customer data
        if (!customers[customerPhone]) {
            customers[customerPhone] = {
                name: customerName,
                phone: customerPhone,
                orders: 0,
                totalSpent: 0,
                lastOrder: new Date()
            };
        }
        customers[customerPhone].orders += 1;
        customers[customerPhone].totalSpent += cartTotal;
        customers[customerPhone].lastOrder = new Date();

        // Clear cart after successful payment
        setTimeout(() => {
            cart = [];
            updateCartDisplay();
            closePaymentModal();
            toggleCart();
            alert('Thank you for your purchase! You will receive an SMS confirmation shortly.');
            
            // Refresh admin dashboard if it's open
            if (isAdminLoggedIn && document.getElementById('adminDashboard').style.display === 'block') {
                refreshAdminDashboard();
            }
            
            // Reset button
            payBtn.disabled = false;
            payBtn.innerHTML = 'Pay with M-Pesa';
        }, 3000);
        
    }, 3000);
}

// Show payment status
function showPaymentStatus(message, type) {
    const paymentStatus = document.getElementById('paymentStatus');
    paymentStatus.textContent = message;
    paymentStatus.className = `payment-status status-${type}`;
    paymentStatus.style.display = 'block';
}

// Modal functions
function openModal(type) {
    document.getElementById('authModal').style.display = 'block';
    if (type === 'login') {
        switchToLogin();
    } else if (type === 'register') {
        switchToRegister();
    }
}

function closeModal() {
    document.getElementById('authModal').style.display = 'none';
}

function switchToLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
}

function switchToRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}


// Admin Functions
function handleAdminLogin(event) {
    event.preventDefault();
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;

    if (username === adminCredentials.username && password === adminCredentials.password) {
        isAdminLoggedIn = true;
        closeModal();
        openAdminDashboard();
    } else {
        alert('Invalid admin credentials. Please try again.');
    }
}

function openAdminDashboard() {
    if (!isAdminLoggedIn) return;
    
    document.getElementById('adminDashboard').style.display = 'block';
    updateAdminOverview();
    populateSalesTable();
    updateAnalytics();
    populateCustomersTable();
}

function closeAdminDashboard() {
    document.getElementById('adminDashboard').style.display = 'none';
}

// Refresh all admin dashboard sections with live data
function refreshAdminDashboard() {
    if (!isAdminLoggedIn) return;
    
    // Determine which section is currently active and update it
    const activeSections = document.querySelectorAll('.admin-section.active');
    
    // Always update overview for the stat cards
    updateAdminOverview();
    
    // Update the currently active section
    activeSections.forEach(section => {
        const sectionId = section.id;
        
        if (sectionId === 'admin-overview') {
            // Overview already updated above
        } else if (sectionId === 'admin-sales') {
            populateSalesTable();
        } else if (sectionId === 'admin-analytics') {
            updateAnalytics();
        } else if (sectionId === 'admin-customers') {
            populateCustomersTable();
        }
    });
}

function showAdminSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Remove active class from nav items
    const navItems = document.querySelectorAll('.admin-nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    // Show selected section
    document.getElementById(`admin-${sectionName}`).classList.add('active');
    event.target.classList.add('active');
    
    // Update data based on section
    if (sectionName === 'overview') {
        updateAdminOverview();
    } else if (sectionName === 'sales') {
        populateSalesTable();
    } else if (sectionName === 'analytics') {
        updateAnalytics();
    } else if (sectionName === 'customers') {
        populateCustomersTable();
    }
}

function updateAdminOverview() {
    // Count all sales regardless of status for dashboard stats
    const totalRevenue = salesHistory.reduce((sum, sale) => sum + sale.total, 0);
    const totalOrders = salesHistory.length;
    const totalCustomersCount = Object.keys(customers).length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Calculate total products sold
    let totalProductsSold = 0;
    salesHistory.forEach(sale => {
        sale.products.forEach(product => {
            totalProductsSold += product.quantity;
        });
    });

    // Find top selling product
    let topProductName = '-';
    const productSales = {};
    salesHistory.forEach(sale => {
        sale.products.forEach(product => {
            if (!productSales[product.name]) {
                productSales[product.name] = 0;
            }
            productSales[product.name] += product.quantity;
        });
    });
    
    const topProd = Object.entries(productSales).sort((a, b) => b[1] - a[1])[0];
    if (topProd) {
        topProductName = topProd[0].length > 20 ? topProd[0].substring(0, 17) + '...' : topProd[0];
    }

    document.getElementById('totalRevenue').textContent = `KSh ${totalRevenue.toLocaleString()}`;
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalProductsSold').textContent = totalProductsSold;
    document.getElementById('totalCustomers').textContent = totalCustomersCount;
    document.getElementById('avgOrderValue').textContent = `KSh ${Math.round(avgOrderValue).toLocaleString()}`;
    document.getElementById('topProduct').textContent = topProductName;

    // Update recent sales chart
    const recentSales = salesHistory.slice(0, 5);
    const chartContainer = document.getElementById('recentSalesChart');
    chartContainer.innerHTML = '';

    if (recentSales.length === 0) {
        chartContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No sales data available</p>';
    } else {
        recentSales.forEach((sale, index) => {
            const saleItem = document.createElement('div');
            saleItem.className = 'chart-bar';
            const percentage = (sale.total / Math.max(...recentSales.map(s => s.total))) * 100;
            
            saleItem.innerHTML = `
                <div class="chart-label">${sale.customer}</div>
                <div class="chart-progress">
                    <div class="chart-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="chart-value">KSh ${sale.total.toLocaleString()}</div>
            `;
            chartContainer.appendChild(saleItem);
        });
    }

    // Calculate revenue for different periods
    updateRevenueAnalysis();
    updateTopProductsOverview();
}

// Calculate revenue for last month, quarter, and year
function updateRevenueAnalysis() {
    const now = new Date();
    const oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
    const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
    const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

    // Last month data - all orders regardless of status
    const lastMonthSales = salesHistory.filter(sale => 
        sale.date >= oneMonthAgo && sale.date <= now
    );
    const lastMonthRevenue = lastMonthSales.reduce((sum, sale) => sum + sale.total, 0);

    // This quarter data - all orders regardless of status
    const quarterSales = salesHistory.filter(sale => 
        sale.date >= threeMonthsAgo && sale.date <= now
    );
    const quarterRevenue = quarterSales.reduce((sum, sale) => sum + sale.total, 0);

    // Annual data - all orders regardless of status
    const annualSales = salesHistory.filter(sale => 
        sale.date >= oneYearAgo && sale.date <= now
    );
    const annualRevenue = annualSales.reduce((sum, sale) => sum + sale.total, 0);

    // Update UI
    document.getElementById('lastMonthRevenue').textContent = `KSh ${lastMonthRevenue.toLocaleString()}`;
    document.getElementById('lastMonthOrders').textContent = `${lastMonthSales.length} orders`;
    
    document.getElementById('quarterRevenue').textContent = `KSh ${quarterRevenue.toLocaleString()}`;
    document.getElementById('quarterOrders').textContent = `${quarterSales.length} orders`;
    
    document.getElementById('annualRevenue').textContent = `KSh ${annualRevenue.toLocaleString()}`;
    document.getElementById('annualOrders').textContent = `${annualSales.length} orders`;
}

// Display top 5 products on overview
function updateTopProductsOverview() {
    const productSales = {};
    salesHistory.forEach(sale => {
        sale.products.forEach(product => {
            if (!productSales[product.name]) {
                productSales[product.name] = { quantity: 0, revenue: 0, price: product.price };
            }
            productSales[product.name].quantity += product.quantity;
            const price = parseFloat(product.price.replace('KSh ', '').replace(',', ''));
            productSales[product.name].revenue += price * product.quantity;
        });
    });

    const topProducts = Object.entries(productSales)
        .sort((a, b) => b[1].quantity - a[1].quantity)
        .slice(0, 5);

    const container = document.getElementById('topProductsOverview');
    container.innerHTML = '';

    if (topProducts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No product data available</p>';
        return;
    }

    const maxQuantity = Math.max(...topProducts.map(p => p[1].quantity));
    
    topProducts.forEach(([productName, data]) => {
        const percentage = (data.quantity / maxQuantity) * 100;
        const item = document.createElement('div');
        item.className = 'chart-bar';
        
        item.innerHTML = `
            <div class="chart-label" style="font-weight: 500;">${productName}</div>
            <div class="chart-progress">
                <div class="chart-fill" style="width: ${percentage}%"></div>
            </div>
            <div style="min-width: 120px; text-align: right;">
                <div style="font-weight: bold; color: #667eea;">${data.quantity} sold</div>
                <div style="font-size: 0.85rem; color: #666;">KSh ${data.revenue.toLocaleString()}</div>
            </div>
        `;
        container.appendChild(item);
    });
}

function populateSalesTable() {
    const tbody = document.getElementById('salesTableBody');
    tbody.innerHTML = '';

    if (salesHistory.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #666;">No sales data available</td></tr>';
        return;
    }

    salesHistory.forEach((sale, index) => {
        const row = document.createElement('tr');
        const productsText = sale.products.map(p => `${p.name} (${p.quantity})`).join(', ');
        const statusClass = sale.status === 'completed' ? 'status-completed' : sale.status === 'shipped' ? 'status-shipped' : sale.status === 'processing' ? 'status-processing' : 'status-pending';
        
        row.innerHTML = `
            <td>${sale.id}</td>
            <td>${sale.customer}</td>
            <td>${sale.phone}</td>
            <td title="${productsText}">${productsText.length > 50 ? productsText.substring(0, 50) + '...' : productsText}</td>
            <td>KSh ${sale.total.toLocaleString()}</td>
            <td>${sale.date.toLocaleDateString()}</td>
            <td>
                <select class="status-select" onchange="updateOrderStatus(${index}, this.value)" style="padding: 0.5rem; border-radius: 5px; border: 1px solid #ddd; background: white; cursor: pointer; font-weight: 600; color: #333;">
                    <option value="pending" ${sale.status === 'pending' ? 'selected' : ''}>⏳ Pending</option>
                    <option value="processing" ${sale.status === 'processing' ? 'selected' : ''}>📦 Processing</option>
                    <option value="shipped" ${sale.status === 'shipped' ? 'selected' : ''}>🚚 Shipped</option>
                    <option value="delivered" ${sale.status === 'delivered' ? 'selected' : ''}>✓ Delivered</option>
                </select>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Update order status
function updateOrderStatus(index, newStatus) {
    const statuses = ['pending', 'processing', 'shipped', 'delivered'];
    if (statuses.includes(newStatus)) {
        salesHistory[index].status = newStatus;
        populateSalesTable();
        alert(`Order ${salesHistory[index].id} status updated to: ${newStatus.toUpperCase()}`);
    }
}

function updateAnalytics() {
    // Top selling products
    const productSales = {};
    salesHistory.forEach(sale => {
        sale.products.forEach(product => {
            if (!productSales[product.name]) {
                productSales[product.name] = { quantity: 0, revenue: 0 };
            }
            productSales[product.name].quantity += product.quantity;
            const price = parseFloat(product.price.replace('KSh ', '').replace(',', ''));
            productSales[product.name].revenue += price * product.quantity;
        });
    });

    const topProducts = Object.entries(productSales)
        .sort((a, b) => b[1].quantity - a[1].quantity)
        .slice(0, 10);

    const topProductsChart = document.getElementById('topProductsChart');
    topProductsChart.innerHTML = '';

    if (topProducts.length === 0) {
        topProductsChart.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No product data available</p>';
    } else {
        const maxQuantity = Math.max(...topProducts.map(p => p[1].quantity));
        
        // Create a visual chart with bars and detailed info
        const chartHTML = topProducts.map(([productName, data], idx) => {
            const percentage = (data.quantity / maxQuantity) * 100;
            const colors = ['#667eea', '#764ba2', '#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4', '#ff6348', '#a29bfe', '#fd79a8', '#fdcb6e'];
            const color = colors[idx % colors.length];
            
            return `
                <div style="margin-bottom: 1.5rem; padding: 1rem; background: #f8f9fa; border-radius: 10px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <strong style="color: #333;">${idx + 1}. ${productName}</strong>
                        <span style="color: #667eea; font-weight: bold;">${data.quantity} units | KSh ${data.revenue.toLocaleString()}</span>
                    </div>
                    <div style="height: 30px; background: #e1e5e9; border-radius: 15px; overflow: hidden; position: relative;">
                        <div style="height: 100%; background: linear-gradient(90deg, ${color}, ${color}99); width: ${percentage}%; border-radius: 15px; transition: width 0.5s ease; display: flex; align-items: center; padding-left: 10px;">
                            <span style="color: white; font-weight: bold; font-size: 0.85rem;">${Math.round(percentage)}%</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        topProductsChart.innerHTML = `
            <div style="padding: 1rem;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem; text-align: center;">
                    <strong style="font-size: 1.1rem;">Top 10 Best Selling Products</strong>
                </div>
                ${chartHTML}
            </div>
        `;
    }

    // Sales by category
    const categorySales = {};
    salesHistory.forEach(sale => {
        sale.products.forEach(product => {
            if (!categorySales[product.category]) {
                categorySales[product.category] = { quantity: 0, revenue: 0 };
            }
            categorySales[product.category].quantity += product.quantity;
            const price = parseFloat(product.price.replace('KSh ', '').replace(',', ''));
            categorySales[product.category].revenue += price * product.quantity;
        });
    });

    const categoryChart = document.getElementById('categoryChart');
    categoryChart.innerHTML = '';

    if (Object.keys(categorySales).length === 0) {
        categoryChart.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No category data available</p>';
    } else {
        const maxRevenue = Math.max(...Object.values(categorySales).map(c => c.revenue));
        const categoryColors = ['#667eea', '#764ba2', '#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4'];
        let colorIdx = 0;
        
        const categoryHTML = Object.entries(categorySales)
            .sort((a, b) => b[1].revenue - a[1].revenue)
            .map(([category, data]) => {
                const percentage = (data.revenue / maxRevenue) * 100;
                const color = categoryColors[colorIdx++ % categoryColors.length];
                const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
                
                return `
                    <div style="margin-bottom: 1.5rem; padding: 1rem; background: #f8f9fa; border-radius: 10px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <strong style="color: #333;">${categoryName}</strong>
                            <span style="color: #667eea; font-weight: bold;">KSh ${data.revenue.toLocaleString()}</span>
                        </div>
                        <div style="height: 35px; background: #e1e5e9; border-radius: 15px; overflow: hidden; position: relative;">
                            <div style="height: 100%; background: ${color}; width: ${percentage}%; border-radius: 15px; transition: width 0.5s ease; display: flex; align-items: center; justify-content: flex-end; padding-right: 10px;">
                                <span style="color: white; font-weight: bold; font-size: 0.9rem;">${Math.round(percentage)}% (${data.quantity} items)</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        
        categoryChart.innerHTML = `
            <div style="padding: 1rem;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem; text-align: center;">
                    <strong style="font-size: 1.1rem;">Sales Revenue by Category</strong>
                </div>
                ${categoryHTML}
            </div>
        `;
    }

    // Sales Trend (Last 7 Days)
    updateSalesTrendChart();
    
    // Order Status Distribution
    updateOrderStatusChart();
}

// Sales Trend Chart - Show daily sales for the last 7 days
function updateSalesTrendChart() {
    const salesTrendChart = document.getElementById('salesTrendChart');
    salesTrendChart.innerHTML = '';
    
    // Get data for last 7 days
    const dailySales = {};
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateKey = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        dailySales[dateKey] = 0;
    }
    
    // Calculate sales for each day
    salesHistory.forEach(sale => {
        const saleDate = sale.date instanceof Date ? sale.date : new Date(sale.date);
        const dateKey = saleDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        if (dailySales.hasOwnProperty(dateKey)) {
            dailySales[dateKey] += sale.total;
        }
    });
    
    const maxSale = Math.max(...Object.values(dailySales));
    
    if (maxSale === 0) {
        salesTrendChart.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No sales data available</p>';
        return;
    }
    
    const trendHTML = Object.entries(dailySales).map(([date, amount]) => {
        const percentage = (amount / maxSale) * 100 || 0;
        const colors = ['#667eea', '#764ba2', '#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4', '#ff6348'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        return `
            <div style="margin-bottom: 1rem; padding: 0.75rem; background: #f8f9fa; border-radius: 8px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <strong style="color: #333;">${date}</strong>
                    <span style="color: #667eea; font-weight: bold;">KSh ${amount.toLocaleString()}</span>
                </div>
                <div style="height: 25px; background: #e1e5e9; border-radius: 12px; overflow: hidden;">
                    <div style="height: 100%; background: ${color}; width: ${percentage}%; border-radius: 12px; transition: width 0.5s ease;"></div>
                </div>
            </div>
        `;
    }).join('');
    
    salesTrendChart.innerHTML = `
        <div style="padding: 1rem;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem; text-align: center;">
                <strong style="font-size: 1.1rem;">Daily Sales Performance</strong>
            </div>
            ${trendHTML}
        </div>
    `;
}

// Order Status Distribution Chart
function updateOrderStatusChart() {
    const orderStatusChart = document.getElementById('orderStatusChart');
    orderStatusChart.innerHTML = '';
    
    const statusCounts = {
        'pending': 0,
        'processing': 0,
        'shipped': 0,
        'delivered': 0
    };
    
    salesHistory.forEach(sale => {
        if (statusCounts.hasOwnProperty(sale.status)) {
            statusCounts[sale.status]++;
        }
    });
    
    const total = Object.values(statusCounts).reduce((a, b) => a + b, 0);
    
    if (total === 0) {
        orderStatusChart.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No orders available</p>';
        return;
    }
    
    const statusEmojis = { pending: '⏳', processing: '📦', shipped: '🚚', delivered: '✅' };
    const statusColors = { pending: '#ff9800', processing: '#2196f3', shipped: '#9c27b0', delivered: '#4caf50' };
    
    const statusHTML = Object.entries(statusCounts).map(([status, count]) => {
        const percentage = (count / total) * 100;
        const color = statusColors[status];
        const emoji = statusEmojis[status];
        
        return `
            <div style="margin-bottom: 1.5rem; padding: 1rem; background: #f8f9fa; border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <strong style="color: #333; font-size: 1rem;">${emoji} ${status.charAt(0).toUpperCase() + status.slice(1)}</strong>
                    <span style="background: ${color}; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-weight: bold; font-size: 0.9rem;">${count} orders</span>
                </div>
                <div style="height: 40px; background: #e1e5e9; border-radius: 20px; overflow: hidden;">
                    <div style="height: 100%; background: linear-gradient(90deg, ${color}, ${color}dd); width: ${percentage}%; border-radius: 20px; transition: width 0.5s ease; display: flex; align-items: center; justify-content: center;">
                        <span style="color: white; font-weight: bold; font-size: 0.9rem;">${Math.round(percentage)}%</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    orderStatusChart.innerHTML = `
        <div style="padding: 1rem;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem; text-align: center;">
                <strong style="font-size: 1.1rem;">Order Status Distribution</strong>
            </div>
            ${statusHTML}
        </div>
    `;
}

function populateCustomersTable() {
    const tbody = document.getElementById('customersTableBody');
    tbody.innerHTML = '';

    const customerList = Object.values(customers);
    
    if (customerList.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #666;">No customer data available</td></tr>';
        return;
    }

    customerList.sort((a, b) => b.totalSpent - a.totalSpent);

    customerList.forEach(customer => {
        const row = document.createElement('tr');
        const status = customer.orders > 5 ? 'VIP' : customer.orders > 2 ? 'Regular' : 'New';
        const statusClass = status === 'VIP' ? 'status-completed' : status === 'Regular' ? 'status-pending' : 'status-badge';
        
        row.innerHTML = `
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
            <td>${customer.orders}</td>
            <td>KSh ${customer.totalSpent.toLocaleString()}</td>
            <td>${customer.lastOrder.toLocaleDateString()}</td>
            <td><span class="status-badge ${statusClass}">${status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function filterSales() {
    const searchTerm = document.getElementById('salesSearchInput').value.toLowerCase();
    const dateFilter = document.getElementById('salesDateFilter').value;
    
    let filteredSales = salesHistory;
    
    if (searchTerm) {
        filteredSales = filteredSales.filter(sale => 
            sale.customer.toLowerCase().includes(searchTerm) ||
            sale.phone.includes(searchTerm) ||
            sale.id.toLowerCase().includes(searchTerm)
        );
    }
    
    if (dateFilter) {
        const filterDate = new Date(dateFilter);
        filteredSales = filteredSales.filter(sale => 
            sale.date.toDateString() === filterDate.toDateString()
        );
    }

    const tbody = document.getElementById('salesTableBody');
    tbody.innerHTML = '';

    if (filteredSales.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem; color: #666;">No matching sales found</td></tr>';
        return;
    }

    filteredSales.forEach(sale => {
        const row = document.createElement('tr');
        const productsText = sale.products.map(p => `${p.name} (${p.quantity})`).join(', ');
        const statusClass = sale.status === 'completed' ? 'status-completed' : 'status-pending';
        
        row.innerHTML = `
            <td>${sale.id}</td>
            <td>${sale.customer}</td>
            <td>${sale.phone}</td>
            <td title="${productsText}">${productsText.length > 50 ? productsText.substring(0, 50) + '...' : productsText}</td>
            <td>KSh ${sale.total.toLocaleString()}</td>
            <td>${sale.date.toLocaleDateString()}</td>
            <td><span class="status-badge ${statusClass}">${sale.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function filterCustomers() {
    const searchTerm = document.getElementById('customerSearchInput').value.toLowerCase();
    
    const filteredCustomers = Object.values(customers).filter(customer =>
        customer.name.toLowerCase().includes(searchTerm) ||
        customer.phone.includes(searchTerm)
    );

    const tbody = document.getElementById('customersTableBody');
    tbody.innerHTML = '';

    if (filteredCustomers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #666;">No matching customers found</td></tr>';
        return;
    }

    filteredCustomers.sort((a, b) => b.totalSpent - a.totalSpent);

    filteredCustomers.forEach(customer => {
        const row = document.createElement('tr');
        const status = customer.orders > 5 ? 'VIP' : customer.orders > 2 ? 'Regular' : 'New';
        const statusClass = status === 'VIP' ? 'status-completed' : status === 'Regular' ? 'status-pending' : 'status-badge';
        
        row.innerHTML = `
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
            <td>${customer.orders}</td>
            <td>KSh ${customer.totalSpent.toLocaleString()}</td>
            <td>${customer.lastOrder.toLocaleDateString()}</td>
            <td><span class="status-badge ${statusClass}">${status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function exportSalesData() {
    if (salesHistory.length === 0) {
        alert('No sales data to export');
        return;
    }

    let csvContent = "Order ID,Customer,Phone,Products,Total,Date,Status\n";
    
    salesHistory.forEach(sale => {
        const productsText = sale.products.map(p => `${p.name} (${p.quantity})`).join('; ');
        csvContent += `${sale.id},"${sale.customer}",${sale.phone},"${productsText}",${sale.total},${sale.date.toLocaleDateString()},${sale.status}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uwezo_sales_data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

function exportCustomerData() {
    const customerList = Object.values(customers);
    
    if (customerList.length === 0) {
        alert('No customer data to export');
        return;
    }

    let csvContent = "Customer Name,Phone,Total Orders,Total Spent,Last Order\n";
    
    customerList.forEach(customer => {
        csvContent += `"${customer.name}",${customer.phone},${customer.orders},${customer.totalSpent},${customer.lastOrder.toLocaleDateString()}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uwezo_customers_data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Restore user session from localStorage on page load
function restoreUserSession() {
    // Load registered users from localStorage
    const savedUsers = localStorage.getItem('registeredUsers');
    if (savedUsers) {
        try {
            registeredUsers = JSON.parse(savedUsers);
        } catch (e) {
            console.log('Could not load registered users');
        }
    }
    
    // Check if there's a saved user session
    const savedSession = localStorage.getItem('currentUserSession');
    
    if (savedSession) {
        try {
            const session = JSON.parse(savedSession);
            const userEmail = session.email;
            const isAdmin = session.isAdmin;
            
            if (isAdmin) {
                // Restore admin session
                isAdminLoggedIn = true;
                currentLoggedInUser = null;
                updateAuthButtons('Admin', true);
                // Note: Admin dashboard will open when they click the admin button
            } else {
                // Restore regular user session
                currentLoggedInUser = {
                    email: userEmail,
                    loginTime: new Date(session.loginTime)
                };
                
                // Initialize user orders if not exists
                if (!userOrders[userEmail]) {
                    userOrders[userEmail] = [];
                }
                
                // Load user's orders from localStorage
                const savedOrders = localStorage.getItem(`userOrders_${userEmail}`);
                if (savedOrders) {
                    try {
                        userOrders[userEmail] = JSON.parse(savedOrders);
                    } catch (e) {
                        console.log('Could not load saved orders');
                    }
                }
                
                // Update UI to show logged in state
                updateAuthButtons(userEmail, false);
                updateCartDisplay();
            }
        } catch (e) {
            console.log('Could not restore session:', e);
            localStorage.removeItem('currentUserSession');
        }
    }
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    const credential = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Check if it's an admin login
    if (credential === adminCredentials.username && password === adminCredentials.password) {
        // Admin login successful
        isAdminLoggedIn = true;
        currentLoggedInUser = null;
        closeModal();
        
        // Save admin session to localStorage
        localStorage.setItem('currentUserSession', JSON.stringify({
            email: adminCredentials.username,
            isAdmin: true,
            loginTime: new Date().toISOString()
        }));
        
        openAdminDashboard();
        // Update auth buttons to show admin is logged in
        updateAuthButtons(adminCredentials.username, true);
        return;
    }
    
    // Regular user login
    // Check if the user exists
    if (!registeredUsers[credential]) {
        alert(`No account found for "${credential}". Please create an account first by signing up.`);
        switchToRegister();
        return;
    }
    
    // Verify password
    if (registeredUsers[credential].password !== password) {
        alert('Incorrect password. Please try again.');
        return;
    }
    
    // Simulate login process
    alert(`Welcome back! Logged in as: ${credential}`);
    closeModal();
    
    // Track the logged-in user
    currentLoggedInUser = {
        email: credential,
        loginTime: new Date()
    };
    
    // Initialize user orders if not exists
    if (!userOrders[credential]) {
        userOrders[credential] = [];
    }
    
    // Load user's orders from localStorage
    const savedOrders = localStorage.getItem(`userOrders_${credential}`);
    if (savedOrders) {
        try {
            userOrders[credential] = JSON.parse(savedOrders);
        } catch (e) {
            console.log('Could not load saved orders');
        }
    }
    
    // Clear cart for new login
    cart = [];
    cartTotal = 0;
    
    // Save user session to localStorage
    localStorage.setItem('currentUserSession', JSON.stringify({
        email: credential,
        isAdmin: false,
        loginTime: new Date().toISOString()
    }));
    
    // Update UI to show logged in state
    updateAuthButtons(credential, false);
    updateCartDisplay();
    
    // Show notification for orders if any exist
    if (userOrders[credential].length > 0) {
        console.log(`You have ${userOrders[credential].length} previous orders`);
    }
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validate email format (must end with @gmail.com)
    const emailRegex = /^[a-zA-Z0-9._%-]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
        alert('Invalid email format. Email must be in the format: yourname@gmail.com');
        return;
    }
    
    // Validate password strength
    const passwordStrengthRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordStrengthRegex.test(password)) {
        alert('Password must be strong! Requirements:\n' +
              '• Minimum 8 characters\n' +
              '• At least 1 capital letter (A-Z)\n' +
              '• At least 1 digit (0-9)\n' +
              '• At least 1 special character (@$!%*?&)');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    // Check if email already exists
    if (registeredUsers[email]) {
        alert('An account with this email already exists. Please login instead.');
        switchToLogin();
        return;
    }
    
    // Register the user
    registeredUsers[email] = {
        name: name,
        email: email,
        password: password,
        registrationDate: new Date().toISOString()
    };
    
    // Save registered users to localStorage
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    
    // Initialize user profile details
    const userDetails = {
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'Kenya',
        lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(`userDetails_${email}`, JSON.stringify(userDetails));
    
    // Simulate registration process
    alert(`Welcome to Uwezo Market, ${name}! Your account has been created.`);
    closeModal();
    
    // Initialize user orders
    if (!userOrders[email]) {
        userOrders[email] = [];
    }
    
    // Clear cart for new registration
    cart = [];
    cartTotal = 0;
    
    // Track the logged-in user
    currentLoggedInUser = {
        email: email,
        loginTime: new Date()
    };
    
    // Save user session to localStorage
    localStorage.setItem('currentUserSession', JSON.stringify({
        email: email,
        isAdmin: false,
        loginTime: new Date().toISOString()
    }));
    
    // Update UI to show logged in state (regular user, not admin)
    updateAuthButtons(email, false);
    updateCartDisplay();
}

// Update auth buttons after login
function updateAuthButtons(credential, isAdmin = false) {
    const authButtons = document.querySelector('.auth-buttons');
    const userDisplay = isAdmin ? 'Admin' : credential.split('@')[0];
    authButtons.innerHTML = `
        <div class="cart-icon" onclick="toggleCart()">
            🛒
            <span class="cart-count" id="cartCount">${cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        ${!isAdmin ? `<a href="#" class="btn btn-secondary" onclick="openOrdersModal()" style="background: #667eea; color: white; border-color: #667eea;">📦 My Orders</a>` : ''}
        <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 1rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px; font-weight: 600; box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3); cursor: pointer;" onclick="openProfileModal()">
            <span style="font-size: 1.3rem;">${isAdmin ? '👨‍💼' : '👤'}</span>
            <div style="display: flex; flex-direction: column; line-height: 1.2;">
                <span style="font-size: 0.85rem; opacity: 0.9;">Welcome back</span>
                <span style="font-size: 1rem; font-weight: 700;">${userDisplay}</span>
            </div>
        </div>
        <a href="#" class="btn btn-secondary" onclick="logout()">Logout</a>
    `;
    updateCartDisplay();
}

// Logout function
function logout() {
    // Close admin dashboard if open
    if (isAdminLoggedIn) {
        closeAdminDashboard();
        isAdminLoggedIn = false;
    }
    
    // Save current user's orders to localStorage before clearing
    if (currentLoggedInUser && userOrders[currentLoggedInUser.email]) {
        localStorage.setItem(`userOrders_${currentLoggedInUser.email}`, JSON.stringify(userOrders[currentLoggedInUser.email]));
    }
    
    // Clear logged-in user
    currentLoggedInUser = null;
    
    // Clear the session from localStorage
    localStorage.removeItem('currentUserSession');
    
    // Close orders modal if open
    closeOrdersModal();
    
    // Clear the shopping cart
    cart = [];
    cartTotal = 0;
    
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <div class="cart-icon" onclick="toggleCart()">
            🛒
            <span class="cart-count" id="cartCount">0</span>
        </div>
        <a href="#" class="btn btn-secondary" onclick="openModal('login')">Login</a>
        <a href="#" class="btn btn-primary" onclick="openModal('register')">Sign Up</a>
    `;
    alert('You have been logged out successfully!');
    updateCartDisplay();
}

// ===== USER PROFILE FUNCTIONS =====

// Open profile modal
function openProfileModal() {
    if (!currentLoggedInUser) {
        alert('Please log in to view your profile');
        return;
    }
    
    const userEmail = currentLoggedInUser.email;
    const profileModal = document.getElementById('profileModal');
    
    // Load user profile data
    const userProfile = registeredUsers[userEmail] || {};
    const userDetails = JSON.parse(localStorage.getItem(`userDetails_${userEmail}`)) || {};
    
    // Populate form fields
    document.getElementById('profileName').value = userProfile.name || '';
    document.getElementById('profileEmail').value = userEmail;
    document.getElementById('profilePhone').value = userDetails.phone || '';
    document.getElementById('profileAddress').value = userDetails.address || '';
    document.getElementById('profileCity').value = userDetails.city || '';
    document.getElementById('profilePostalCode').value = userDetails.postalCode || '';
    document.getElementById('profileCountry').value = userDetails.country || 'Kenya';
    
    profileModal.style.display = 'block';
}

// Close profile modal
function closeProfileModal() {
    const profileModal = document.getElementById('profileModal');
    profileModal.style.display = 'none';
}

// Handle profile update
function handleProfileUpdate(event) {
    event.preventDefault();
    
    if (!currentLoggedInUser) {
        alert('Please log in to update your profile');
        return;
    }
    
    const userEmail = currentLoggedInUser.email;
    const name = document.getElementById('profileName').value;
    const phone = document.getElementById('profilePhone').value;
    const address = document.getElementById('profileAddress').value;
    const city = document.getElementById('profileCity').value;
    const postalCode = document.getElementById('profilePostalCode').value;
    const country = document.getElementById('profileCountry').value;
    
    // Validate phone number (optional but should be valid if provided)
    if (phone && !/^\+?254[0-9]{9}$|^0[0-9]{9}$|^[0-9]{10}$/.test(phone.replace(/\s/g, ''))) {
        alert('Please enter a valid phone number (e.g., +254 7XX XXX XXX or 07XX XXX XXX)');
        return;
    }
    
    // Update user name in registered users
    if (registeredUsers[userEmail]) {
        registeredUsers[userEmail].name = name;
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    }
    
    // Save detailed profile information
    const userDetails = {
        phone: phone,
        address: address,
        city: city,
        postalCode: postalCode,
        country: country,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem(`userDetails_${userEmail}`, JSON.stringify(userDetails));
    
    alert('✅ Your profile has been updated successfully!');
    closeProfileModal();
    
    // Update the welcome message with new name
    updateAuthButtons(userEmail, false);
}

// Search functionality
document.querySelector('.search-bar').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered);
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('authModal');
    const paymentModal = document.getElementById('paymentModal');
    const profileModal = document.getElementById('profileModal');
    const ordersModal = document.getElementById('ordersModal');
    
    if (event.target === modal) {
        closeModal();
    }
    if (event.target === paymentModal) {
        closePaymentModal();
    }
    if (event.target === profileModal) {
        closeProfileModal();
    }
    if (event.target === ordersModal) {
        closeOrdersModal();
    }
});

// Phone number formatting
document.getElementById('phoneNumber').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 9) value = value.slice(0, 9);
    
    if (value.length >= 3 && value.length <= 6) {
        value = value.slice(0, 3) + ' ' + value.slice(3);
    } else if (value.length > 6) {
        value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
    }
    
    e.target.value = value;
});

// ===== USER ORDERS TRACKING FUNCTIONS =====

// Open orders modal
function openOrdersModal() {
    if (!currentLoggedInUser) {
        alert('Please log in to view your orders');
        return;
    }
    
    const modal = document.getElementById('ordersModal');
    if (modal) {
        modal.style.display = 'block';
        displayUserOrders();
    }
}

// Close orders modal
function closeOrdersModal() {
    const modal = document.getElementById('ordersModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Display user orders
function displayUserOrders() {
    const ordersContainer = document.getElementById('userOrdersContainer');
    const noOrdersMsg = document.getElementById('noOrdersMessage');
    
    if (!currentLoggedInUser) {
        noOrdersMsg.style.display = 'block';
        return;
    }
    
    const userEmail = currentLoggedInUser.email;
    const orders = userOrders[userEmail] || [];
    
    if (orders.length === 0) {
        ordersContainer.style.display = 'none';
        noOrdersMsg.style.display = 'block';
        return;
    }
    
    noOrdersMsg.style.display = 'none';
    ordersContainer.style.display = 'block';
    ordersContainer.innerHTML = '';
    
    orders.forEach((order, index) => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        orderCard.style.cssText = 'background: #fff; border: 1px solid #ddd; border-radius: 10px; padding: 1.5rem; margin-bottom: 1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1);';
        
        // Status color
        let statusColor = '#ff9800'; // pending
        let statusIcon = '⏳';
        if (order.status === 'completed') {
            statusColor = '#4caf50';
            statusIcon = '✓';
        } else if (order.status === 'processing') {
            statusColor = '#2196f3';
            statusIcon = '📦';
        } else if (order.status === 'shipped') {
            statusColor = '#9c27b0';
            statusIcon = '🚚';
        }
        
        const orderDate = order.date instanceof Date ? order.date : new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString() + ' ' + orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        let productsHTML = order.products.map((p, idx) => {
            const unitPrice = parseFloat(p.price.replace('KSh ', '').replace(',', ''));
            const itemTotal = unitPrice * p.quantity;
            return `
            <div style="display: flex; flex-direction: column; padding: 0.75rem; background: #f8f9fa; border-radius: 8px; margin-bottom: 0.5rem; border-left: 4px solid #667eea;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
                    <strong style="color: #333;">${p.name}</strong>
                    <span style="background: #667eea; color: white; padding: 0.25rem 0.5rem; border-radius: 15px; font-size: 0.85rem; font-weight: bold;">x${p.quantity}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: #666;">
                    <span>Unit Price: <strong>KSh ${unitPrice.toLocaleString()}</strong></span>
                    <span style="color: #667eea; font-weight: bold;">Subtotal: KSh ${itemTotal.toLocaleString()}</span>
                </div>
            </div>
        `}).join('');
        
        orderCard.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 1rem;">
                <div>
                    <div style="font-size: 1.1rem; font-weight: bold; color: #333; margin-bottom: 0.25rem;">Order #${order.id}</div>
                    <div style="display: grid; grid-template-columns: auto auto; gap: 1rem; font-size: 0.9rem; color: #666;">
                        <div>
                            <strong style="color: #667eea;">📅 Order Date:</strong><br>
                            <span>${orderDate.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div>
                            <strong style="color: #667eea;">🕐 Order Time:</strong><br>
                            <span>${orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second: '2-digit'})}</span>
                        </div>
                    </div>
                </div>
                <div style="background: ${statusColor}; color: white; padding: 0.75rem 1.5rem; border-radius: 20px; font-weight: bold; display: flex; align-items: center; gap: 0.5rem; white-space: nowrap;">
                    ${statusIcon} ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <div style="font-weight: bold; color: #333; margin-bottom: 0.75rem; font-size: 1.05rem;">📦 Order Items:</div>
                ${productsHTML}
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 2px solid #f0f0f0; background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                <div>
                    <div style="font-size: 0.9rem; color: #666; margin-bottom: 0.25rem;">Total Amount</div>
                    <div style="font-size: 1.8rem; font-weight: bold; color: #667eea;">KSh ${order.total.toLocaleString()}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.9rem; color: #666; margin-bottom: 0.5rem;">Number of Items: <strong>${order.products.reduce((sum, p) => sum + p.quantity, 0)}</strong></div>
                    <button class="btn btn-secondary" onclick="viewOrderDetailsModal('${order.id}')" style="background: #667eea; color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer; font-weight: bold;">📋 Full Details</button>
                </div>
            </div>
            
            ${order.trackingNumber ? `<div style="padding: 0.75rem 1rem; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 8px; font-size: 0.9rem;">
                <strong>📍 Tracking Number:</strong> <span style="font-family: monospace; font-weight: bold;">${order.trackingNumber}</span>
            </div>` : ''}
        `;
        
        ordersContainer.appendChild(orderCard);
    });
}

// View order details in a detailed modal
function viewOrderDetailsModal(orderId) {
    // Find the order
    let order = null;
    for (let userEmail in userOrders) {
        const foundOrder = userOrders[userEmail].find(o => o.id === orderId);
        if (foundOrder) {
            order = foundOrder;
            break;
        }
    }
    
    if (!order) {
        alert('Order not found');
        return;
    }
    
    // Create detailed modal
    const modal = document.createElement('div');
    modal.id = 'detailsModal';
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 10000;';
    
    const orderDate = order.date instanceof Date ? order.date : new Date(order.date);
    const statusColors = { pending: '#ff9800', processing: '#2196f3', shipped: '#9c27b0', delivered: '#4caf50' };
    const statusEmojis = { pending: '⏳', processing: '📦', shipped: '🚚', delivered: '✅' };
    
    const itemsHTML = order.products.map(p => {
        const unitPrice = parseFloat(p.price.replace('KSh ', '').replace(',', ''));
        const itemTotal = unitPrice * p.quantity;
        return `
        <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 1rem; text-align: left;">
                <strong style="color: #333;">${p.name}</strong>
                <div style="font-size: 0.85rem; color: #666; margin-top: 0.25rem;">SKU: ${p.id}</div>
            </td>
            <td style="padding: 1rem; text-align: center;">
                <span style="background: #f0f0f0; padding: 0.25rem 0.75rem; border-radius: 15px; font-weight: bold;">${p.quantity}</span>
            </td>
            <td style="padding: 1rem; text-align: right;">
                <span style="color: #667eea; font-weight: bold;">KSh ${unitPrice.toLocaleString()}</span>
            </td>
            <td style="padding: 1rem; text-align: right;">
                <span style="font-weight: bold; color: #333;">KSh ${itemTotal.toLocaleString()}</span>
            </td>
        </tr>
        `;
    }).join('');
    
    const totalItems = order.products.reduce((sum, p) => sum + p.quantity, 0);
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 15px; max-width: 700px; width: 95%; max-height: 85vh; overflow-y: auto; box-shadow: 0 10px 40px rgba(0,0,0,0.3); position: relative;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 2rem; border-radius: 15px 15px 0 0; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100;">
                <div>
                    <h2 style="margin: 0; font-size: 1.5rem;">📋 Order Details</h2>
                    <p style="margin: 0.5rem 0 0 0; opacity: 0.9;">Order #${order.id}</p>
                </div>
                <button onclick="document.getElementById('detailsModal').remove()" style="background: white; border: none; font-size: 1.5rem; cursor: pointer; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #667eea; font-weight: bold;">×</button>
            </div>
            
            <!-- Content -->
            <div style="padding: 2rem;">
                <!-- Order Status and Time -->
                <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem; border-left: 4px solid ${statusColors[order.status]};">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem;">
                        <div>
                            <div style="font-size: 0.85rem; color: #666; margin-bottom: 0.5rem; font-weight: bold;">ORDER STATUS</div>
                            <div style="background: ${statusColors[order.status]}; color: white; padding: 0.5rem 1rem; border-radius: 20px; display: inline-block; font-weight: bold;">
                                ${statusEmojis[order.status]} ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </div>
                        </div>
                        <div>
                            <div style="font-size: 0.85rem; color: #666; margin-bottom: 0.5rem; font-weight: bold;">📅 ORDER DATE</div>
                            <div style="font-size: 1rem; font-weight: bold; color: #333;">
                                ${orderDate.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                            </div>
                        </div>
                        <div>
                            <div style="font-size: 0.85rem; color: #666; margin-bottom: 0.5rem; font-weight: bold;">🕐 ORDER TIME</div>
                            <div style="font-size: 1rem; font-weight: bold; color: #333;">
                                ${orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second: '2-digit'})}
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Items Table -->
                <div style="margin-bottom: 2rem;">
                    <h3 style="margin-bottom: 1rem; color: #333; font-size: 1.1rem;">📦 Order Items (${totalItems} ${totalItems === 1 ? 'item' : 'items'})</h3>
                    <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                        <thead>
                            <tr style="background: #667eea; color: white;">
                                <th style="padding: 1rem; text-align: left; font-weight: bold;">Product Name</th>
                                <th style="padding: 1rem; text-align: center; font-weight: bold;">Qty</th>
                                <th style="padding: 1rem; text-align: right; font-weight: bold;">Unit Price</th>
                                <th style="padding: 1rem; text-align: right; font-weight: bold;">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsHTML}
                        </tbody>
                    </table>
                </div>
                
                <!-- Order Summary -->
                <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; padding-bottom: 0.75rem; border-bottom: 1px solid #ddd;">
                        <span style="color: #666;">Subtotal</span>
                        <span style="font-weight: bold; color: #333;">KSh ${order.total.toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem; padding-bottom: 0.75rem; border-bottom: 1px solid #ddd;">
                        <span style="color: #666;">Delivery Fee</span>
                        <span style="font-weight: bold; color: #333;">KSh 0</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 1.1rem;">
                        <strong style="color: #333;">Grand Total</strong>
                        <strong style="color: #667eea;">KSh ${order.total.toLocaleString()}</strong>
                    </div>
                </div>
                
                <!-- Tracking Info -->
                ${order.trackingNumber ? `
                <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem;">
                    <div style="font-size: 0.9rem; margin-bottom: 0.5rem; opacity: 0.9;">📍 TRACKING NUMBER</div>
                    <div style="font-size: 1.3rem; font-weight: bold; font-family: monospace;">${order.trackingNumber}</div>
                    <div style="font-size: 0.85rem; margin-top: 1rem; opacity: 0.8;">Use this number to track your package</div>
                </div>
                ` : ''}
                
                <!-- Footer Actions -->
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button onclick="document.getElementById('detailsModal').remove()" style="background: #667eea; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 0.95rem;">Close Details</button>
                    ${order.status !== 'delivered' ? `<button onclick="alert('Download invoice for order ${order.id}')" style="background: #f0f0f0; color: #333; padding: 0.75rem 1.5rem; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 0.95rem;">📥 Download Invoice</button>` : ''}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// View order details (legacy - redirects to modal)
function viewOrderDetails(orderId) {
    viewOrderDetailsModal(orderId);
}

// Track order
function trackOrder(orderId) {
    // Find the order
    let order = null;
    for (let userEmail in userOrders) {
        const foundOrder = userOrders[userEmail].find(o => o.id === orderId);
        if (foundOrder) {
            order = foundOrder;
            break;
        }
    }
    
    if (!order) return;
    
    // Simulate status update
    const statuses = ['pending', 'processing', 'shipped', 'completed'];
    const currentIndex = statuses.indexOf(order.status);
    if (currentIndex < statuses.length - 1) {
        order.status = statuses[currentIndex + 1];
    }
    
    displayUserOrders();
    alert(`Order ${orderId} status updated to: ${order.status.toUpperCase()}`);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
