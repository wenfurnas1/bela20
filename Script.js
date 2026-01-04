// Produtos da loja
const products = [{
        id: 1,
        name: 'Blusa Manga Curta Floral',
        img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop',
        category: 'blusas',
        price: 20,
        size: 'M',
        description: 'Blusa leve com estampa floral'
    },
    {
        id: 2,
        name: 'Vestido Midi Elegante',
        img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
        category: 'vestidos',
        price: 20,
        size: 'P',
        description: 'Vestido midi para ocasiões especiais'
    },
    {
        id: 3,
        name: 'Calça Jeans Skinny',
        img: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=500&fit=crop',
        category: 'calcas',
        price: 20,
        size: 'G',
        description: 'Calça jeans modelo skinny'
    },
    {
        id: 4,
        name: 'Saia Midi Plissada',
        img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=500&fit=crop',
        category: 'saias',
        price: 20,
        size: 'M',
        description: 'Saia midi plissada'
    },
    {
        id: 5,
        name: 'Blusa Canelada Básica',
        img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
        category: 'blusas',
        price: 20,
        size: 'P',
        description: 'Blusa canelada básica'
    },
    {
        id: 6,
        name: 'Vestido Curto Verão',
        img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop',
        category: 'vestidos',
        price: 20,
        size: 'G',
        description: 'Vestido curto para verão'
    },
    {
        id: 7,
        name: 'Short Jeans Feminino',
        img: 'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=500&fit=crop',
        category: 'calcas',
        price: 20,
        size: 'M',
        description: 'Short jeans confortável'
    },
    {
        id: 8,
        name: 'Saia Longa Estampada',
        img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=500&fit=crop',
        category: 'saias',
        price: 20,
        size: 'P',
        description: 'Saia longa com estampa tropical'
    }
];

let cart = [];
let currentCategory = 'all';
let displayedProducts = 8;
let allProducts = [...products];

// Elementos DOM
const productsGrid = document.getElementById('products-grid');
const cartCount = document.getElementById('cart-count');
const navCartCount = document.getElementById('nav-cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartItemsCount = document.getElementById('cart-items-count');
const emptyCart = document.getElementById('empty-cart');
const checkoutBtn = document.querySelector('.checkout-btn');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const searchContainer = document.getElementById('search-container');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');

// Inicializar produtos
function initProducts() {
    productsGrid.innerHTML = '';

    const productsToShow = currentCategory === 'all' ?
        allProducts.slice(0, displayedProducts) :
        allProducts.filter(p => p.category === currentCategory).slice(0, displayedProducts);

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-badge">R$ ${product.price},00</div>
            <img src="${product.img}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-meta">
                    <div class="product-price">R$ ${product.price},00</div>
                    <div class="product-size">Tam: ${product.size}</div>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" data-product-id="${product.id}">
                    <i class="fas fa-shopping-bag"></i> Adicionar
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Adicionar ao carrinho
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`${product.name} adicionado ao carrinho!`);

    // Feedback visual
    const addBtn = document.querySelector(`[data-product-id="${productId}"]`);
    if (addBtn) {
        addBtn.classList.add('added');
        addBtn.innerHTML = '<i class="fas fa-check"></i> Adicionado!';
        setTimeout(() => {
            addBtn.classList.remove('added');
            addBtn.innerHTML = '<i class="fas fa-shopping-bag"></i> Adicionar';
        }, 1500);
    }
}

// Atualizar carrinho
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Atualizar contadores
    cartCount.textContent = totalItems;
    navCartCount.textContent = totalItems;
    cartItemsCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toFixed(2).replace('.', ',');

    // Atualizar botão de checkout
    checkoutBtn.disabled = totalItems === 0;

    // Atualizar lista do carrinho
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartItems.classList.remove('active');
    } else {
        emptyCart.style.display = 'none';
        cartItems.classList.add('active');
        cartItems.innerHTML = '';

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.img}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-meta">
                        <div class="cart-item-size">Tam: ${item.size}</div>
                        <div class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }

    // Salvar no localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Atualizar quantidade
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Remover do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Item removido do carrinho');
}

// Limpar carrinho
function clearCart() {
    if (cart.length === 0) return;

    if (confirm('Tem certeza que deseja limpar o carrinho?')) {
        cart = [];
        updateCart();
        showNotification('Carrinho limpo');
    }
}

// Finalizar pedido
function checkout() {
    if (cart.length === 0) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let message = `*PEDIDO PARA RETIRADA NA LOJA*\n\n`;
    message += `Olá! Gostaria de fazer um pedido:\n\n`;

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   Tamanho: ${item.size}\n`;
        message += `   Quantidade: ${item.quantity}\n`;
        message += `   Valor: R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n\n`;
    });

    message += `*Resumo:*\n`;
    message += `Total de itens: ${totalItems}\n`;
    message += `Valor total: R$ ${totalPrice.toFixed(2).replace('.', ',')}\n\n`;
    message += `*Informações para retirada:*\n`;
    message += `Nome: _________\n`;
    message += `CPF: _________\n`;
    message += `Telefone: _________\n\n`;
    message += `*Endereço da Loja:*\n`;
    message += `Rua das Flores, 123 - Centro, São Paulo - SP\n`;
    message += `Telefone: (11) 9999-9999`;

    const phone = '5585984838280';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}

// Filtrar por categoria
function filterCategory(category) {
    currentCategory = category;
    displayedProducts = 8;
    initProducts();

    // Scroll para produtos
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Pesquisar produtos
function searchProducts() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (searchTerm.length === 0) {
        searchResults.classList.remove('active');
        return;
    }

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    if (filteredProducts.length === 0) {
        searchResults.innerHTML = '<div class="search-item"><p>Nenhum produto encontrado</p></div>';
    } else {
        searchResults.innerHTML = filteredProducts.map(product => `
            <div class="search-item" onclick="goToProduct(${product.id})">
                <img src="${product.img}" alt="${product.name}">
                <div class="search-item-info">
                    <h4>${product.name}</h4>
                    <div class="price">R$ ${product.price},00</div>
                    <div class="size">Tam: ${product.size}</div>
                </div>
            </div>
        `).join('');
    }

    searchResults.classList.add('active');
}

function goToProduct(productId) {
    addToCart(productId);
    toggleSearch();
}

// Alternar search
function toggleSearch() {
    searchContainer.classList.toggle('active');
    if (searchContainer.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        searchResults.classList.remove('active');
    }
}

// Alternar sidebar
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

// Alternar carrinho
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
}

// Ordenar produtos
function sortProducts() {
    const sortValue = document.getElementById('sort-select').value;

    switch (sortValue) {
        case 'name':
            allProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price':
            allProducts.sort((a, b) => a.price - b.price);
            break;
        case 'recent':
        default:
            allProducts = [...products]; // Voltar à ordem original
            break;
    }

    initProducts();
}

// Carregar mais produtos
function loadMoreProducts() {
    displayedProducts += 4;
    initProducts();
}

// Notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary);
        color: white;
        padding: 12px 24px;
        border-radius: var(--radius);
        box-shadow: var(--shadow-heavy);
        z-index: 2000;
        animation: slideDown 0.3s ease;
        max-width: 90%;
        text-align: center;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Adicionar animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translate(-50%, -20px); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
    }
    
    @keyframes slideUp {
        from { transform: translate(-50%, 0); opacity: 1; }
        to { transform: translate(-50%, -20px); opacity: 0; }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse 0.5s ease;
    }
`;
document.head.appendChild(style);

// Carregar carrinho salvo
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    initProducts();
    loadCart();

    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (searchContainer.classList.contains('active')) {
                toggleSearch();
            }
            if (sidebar.classList.contains('active')) {
                toggleSidebar();
            }
            if (cartSidebar.classList.contains('active')) {
                toggleCart();
            }
        }
    });

    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});