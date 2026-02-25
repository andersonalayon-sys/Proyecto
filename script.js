// Product Database
const products = [
    {
        id: 1,
        name: "Camisa Corporativa Ejecutiva",
        category: "corporativo",
        price: 85000,
        originalPrice: 100000,
        description: "Camisa de alta calidad en algodón egipcio, ideal para ejecutivos. Disponible en varios colores.",
        image: "fa-shirt",
        sizes: ["S", "M", "L", "XL", "XXL"],
        badge: "Más Vendido"
    },
    {
        id: 2,
        name: "Blazer Corporativo",
        category: "corporativo",
        price: 180000,
        originalPrice: 220000,
        description: "Blazer elegante corte slim fit, perfecto para reuniones de negocios y eventos corporativos.",
        image: "fa-user-tie",
        sizes: ["S", "M", "L", "XL"],
        badge: "Nuevo"
    },
    {
        id: 3,
        name: "Pantalón de Vestir",
        category: "corporativo",
        price: 95000,
        originalPrice: 120000,
        description: "Pantalón de vestir en tela antiarrugas, comodidad y estilo para todo el día.",
        image: "fa-male",
        sizes: ["28", "30", "32", "34", "36", "38"],
        badge: null
    },
    {
        id: 4,
        name: "Overol Industrial",
        category: "industrial",
        price: 120000,
        originalPrice: 150000,
        description: "Overol resistente en mezclilla pesada, ideal para trabajos industriales pesados.",
        image: "fa-hard-hat",
        sizes: ["S", "M", "L", "XL", "XXL"],
        badge: "Resistente"
    },
    {
        id: 5,
        name: "Chaleco de Seguridad Reflectivo",
        category: "seguridad",
        price: 45000,
        originalPrice: 60000,
        description: "Chaleco con cintas reflectivas 360°, cumple con normas de seguridad industrial.",
        image: "fa-vest",
        sizes: ["Único"],
        badge: "Seguridad"
    },
    {
        id: 6,
        name: "Scrubs Médico Premium",
        category: "medico",
        price: 75000,
        originalPrice: 95000,
        description: "Conjunto de scrubs antifluido, cómodo y duradero para personal de salud.",
        image: "fa-user-md",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        badge: "Antifluido"
    },
    {
        id: 7,
        name: "Bata Médica Blanca",
        category: "medico",
        price: 65000,
        originalPrice: 80000,
        description: "Bata clásica blanca para médicos y estudiantes, tela de fácil lavado.",
        image: "fa-stethoscope",
        sizes: ["S", "M", "L", "XL"],
        badge: null
    },
    {
        id: 8,
        name: "Chaqueta de Chef",
        category: "cocina",
        price: 90000,
        originalPrice: 110000,
        description: "Chaqueta de chef transpirable con doble botonadura, diseño profesional.",
        image: "fa-utensils",
        sizes: ["S", "M", "L", "XL", "XXL"],
        badge: "Chef"
    },
    {
        id: 9,
        name: "Delantal de Cocina",
        category: "cocina",
        price: 35000,
        originalPrice: 45000,
        description: "Delantal largo con bolsillos frontales, resistente a manchas y calor.",
        image: "fa-fire",
        sizes: ["Único"],
        badge: null
    },
    {
        id: 10,
        name: "Uniforme Táctico Completo",
        category: "seguridad",
        price: 220000,
        originalPrice: 280000,
        description: "Conjunto táctico para seguridad privada: pantalón, camisa y accesorios.",
        image: "fa-shield-alt",
        sizes: ["S", "M", "L", "XL", "XXL"],
        badge: "Profesional"
    },
    {
        id: 11,
        name: "Camisa Polo Corporativa",
        category: "corporativo",
        price: 55000,
        originalPrice: 70000,
        description: "Polo en piqué de alta calidad con logo bordado, perfecto para uso diario.",
        image: "fa-tshirt",
        sizes: ["S", "M", "L", "XL", "XXL"],
        badge: "Popular"
    },
    {
        id: 12,
        name: "Chaleco Industrial Multibolsillos",
        category: "industrial",
        price: 65000,
        originalPrice: 85000,
        description: "Chaleco funcional con múltiples bolsillos para herramientas.",
        image: "fa-toolbox",
        sizes: ["M", "L", "XL"],
        badge: null
    }
];

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('npr_cart')) || [];
let selectedSize = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// Render Products
function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <i class="fas ${product.image}"></i>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description.substring(0, 60)}...</p>
                <div class="product-footer">
                    <div class="product-price">
                        $${formatPrice(product.price)}
                        ${product.originalPrice ? `<span class="original">$${formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                    <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Products
function filterProducts(category) {
    // Update active category
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    renderProducts(category);
}

// Add to Cart
function addToCart(productId, size = null) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size || (product.sizes[0] !== 'Único' ? 'M' : 'Único'),
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showSuccess('Producto agregado al carrito');
    
    // Open cart sidebar on first add
    if (cart.length === 1 && cart[0].quantity === 1) {
        setTimeout(() => {
            document.getElementById('cartSidebar').classList.add('open');
            document.getElementById('overlay').classList.add('active');
        }, 500);
    }
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

// Update Quantity
function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('npr_cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Tu carrito está vacío</p>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">¡Agrega algunos productos!</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas ${item.image}"></i>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${formatPrice(item.price)}</div>
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 0.5rem;">Talla: ${item.size}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <div class="remove-item" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${formatPrice(total)} COP`;
}

// Toggle Cart
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    } else {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    }
}

// Open Product Modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalInfo = document.getElementById('modalInfo');
    const modalImage = document.getElementById('modalImage');

    modalImage.innerHTML = `<i class="fas ${product.image}"></i>`;
    
    modalInfo.innerHTML = `
        <div class="product-category" style="margin-bottom: 0.5rem;">${product.category}</div>
        <h2 style="color: var(--primary-blue); margin-bottom: 1rem; font-size: 1.8rem;">${product.name}</h2>
        <div style="font-size: 2rem; font-weight: 700; color: var(--primary-orange); margin-bottom: 1rem;">
            $${formatPrice(product.price)}
            ${product.originalPrice ? `<span style="font-size: 1.2rem; color: #999; text-decoration: line-through; margin-left: 10px;">$${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <p style="color: var(--text-light); line-height: 1.8; margin-bottom: 1.5rem;">${product.description}</p>
        
        <div class="size-selector">
            <label>Selecciona tu talla:</label>
            <div class="size-options" id="sizeOptions">
                ${product.sizes.map((size, idx) => `
                    <button class="size-option ${idx === 0 ? 'active' : ''}" onclick="selectSize(this, '${size}')">${size}</button>
                `).join('')}
            </div>
        </div>

        <button class="add-to-cart-large" onclick="addToCartFromModal(${product.id})">
            <i class="fas fa-shopping-cart"></i> Agregar al Carrito
        </button>
    `;

    modal.classList.add('active');
}

// Select Size
function selectSize(element, size) {
    document.querySelectorAll('.size-option').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    selectedSize = size;
}

// Add to Cart from Modal
function addToCartFromModal(productId) {
    const size = selectedSize || document.querySelector('.size-option.active')?.textContent || 'M';
    addToCart(productId, size);
    closeProductModal();
}

// Close Product Modal
function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    selectedSize = null;
}

// Open Checkout
function openCheckout() {
    if (cart.length === 0) return;
    
    const modal = document.getElementById('checkoutModal');
    const summary = document.getElementById('orderSummary');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 200000 ? 0 : 15000;
    const total = subtotal + shipping;

    summary.innerHTML = `
        <h3>Resumen del Pedido</h3>
        ${cart.map(item => `
            <div class="summary-item">
                <span>${item.name} (x${item.quantity})</span>
                <span>$${formatPrice(item.price * item.quantity)}</span>
            </div>
        `).join('')}
        <div class="summary-item" style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;">
            <span>Envío</span>
            <span>${shipping === 0 ? 'Gratis' : '$' + formatPrice(shipping)}</span>
        </div>
        <div class="summary-total">
            <span>Total a Pagar</span>
            <span>$${formatPrice(total)}</span>
        </div>
    `;

    toggleCart();
    modal.classList.add('active');
}

// Close Checkout
function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

// Process Order
function processOrder(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const orderData = {
        customer: Object.fromEntries(formData),
        items: cart,
        date: new Date().toISOString(),
        orderNumber: 'NPR-' + Date.now()
    };

    // Simulate order processing
    const btn = event.target.querySelector('.place-order-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
    btn.disabled = true;

    setTimeout(() => {
        // Save order to localStorage (simulating database)
        const orders = JSON.parse(localStorage.getItem('npr_orders') || '[]');
        orders.push(orderData);
        localStorage.setItem('npr_orders', JSON.stringify(orders));

        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();

        // Close modal and show success
        closeCheckout();
        showSuccess('¡Pedido realizado con éxito! Te contactaremos pronto.', 5000);
        
        // Reset button
        btn.innerHTML = originalText;
        btn.disabled = false;
        event.target.reset();

        // Show order confirmation
        alert(`¡Gracias por tu compra!\n\nNúmero de orden: ${orderData.orderNumber}\n\nTe hemos enviado un correo con los detalles de tu pedido.`);
    }, 2000);
}

// Show Success Message
function showSuccess(message, duration = 3000) {
    const successEl = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    
    successText.textContent = message;
    successEl.classList.add('show');
    
    setTimeout(() => {
        successEl.classList.remove('show');
    }, duration);
}

// Format Price
function formatPrice(price) {
    return price.toLocaleString('es-CO');
}

// Show Section (SPA navigation)
function showSection(sectionName) {
    // Hide all sections
    document.getElementById('home').style.display = 'none';
    document.getElementById('categories').style.display = 'none';
    document.getElementById('products').style.display = 'none';
    document.querySelector('.about-section').style.display = 'none';
    document.querySelector('.contact-section').style.display = 'none';

    // Show requested section
    switch(sectionName) {
        case 'home':
            document.getElementById('home').style.display = 'flex';
            document.getElementById('categories').style.display = 'block';
            document.getElementById('products').style.display = 'block';
            document.getElementById('products').classList.add('active');
            break;
        case 'products':
            document.getElementById('categories').style.display = 'block';
            document.getElementById('products').style.display = 'block';
            document.getElementById('products').classList.add('active');
            break;
        case 'about':
            document.querySelector('.about-section').style.display = 'block';
            break;
        case 'contact':
            document.querySelector('.contact-section').style.display = 'block';
            break;
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Close modals on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
        closeCheckout();
        if (document.getElementById('cartSidebar').classList.contains('open')) {
            toggleCart();
        }
    }
});