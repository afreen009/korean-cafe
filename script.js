// Blooming Cafe - JavaScript

// Cart State
let cart = [];

// DOM Elements
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const notification = document.getElementById('notification');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');

// Toggle Cart
function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('open');
    document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : '';
}

// Add to Cart
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    updateCart();
    showNotification(`${name} added to cart!`);
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update Quantity
function updateQuantity(index, change) {
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCart();
    }
}

// Update Cart Display
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty 🛒</p>';
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₩${(item.price * 1000).toLocaleString()} × ${item.quantity}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${index}, -1)">−</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${index})">🗑️</button>
                </div>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₩${(total * 1000).toLocaleString()}`;
    
    // Save to localStorage
    localStorage.setItem('cafeCart', JSON.stringify(cart));
}

// Show Notification
function showNotification(message) {
    notification.querySelector('.notif-text').textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2500);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderSummary = cart.map(item => `${item.name} x${item.quantity}`).join(', ');
    
    alert(`🌸 Order Confirmed!\n\nItems: ${orderSummary}\nTotal: ₩${(total * 1000).toLocaleString()}\n\n감사합니다! Thank you for your order!`);
    
    cart = [];
    updateCart();
    toggleCart();
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cafeCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// ===== CHATBOT =====

// Toggle Chatbot
function toggleChatbot() {
    chatbotContainer.classList.toggle('open');
    if (chatbotContainer.classList.contains('open')) {
        chatInput.focus();
    }
}

// Handle Enter Key in Chat
function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Send Message
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Generate bot response
    setTimeout(() => {
        const response = generateResponse(message);
        addChatMessage(response, 'bot');
    }, 800);
}

// Add Chat Message
function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    
    const avatar = sender === 'user' ? '👤' : '🐰';
    
    messageDiv.innerHTML = `
        <span class="message-avatar">${avatar}</span>
        <div class="message-content">${message}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate Bot Response
function generateResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Menu Questions
    if (lowerMessage.includes('menu') || lowerMessage.includes('what do you have') || lowerMessage.includes('options')) {
        return "We have delicious Korean-style burgers 🍔 and refreshing matcha & tea drinks 🍵! Our popular items include the Bulgogi Burger and Premium Matcha Latte. Scroll down to see our full menu!";
    }
    
    // Burger Questions
    if (lowerMessage.includes('burger') || lowerMessage.includes('burgers')) {
        return "Our Korean-style burgers are amazing! 🍔<br><br>• <b>Bulgogi Burger</b> - Our bestseller with marinated beef<br>• <b>Kimchi Cheese Burger</b> - With aged kimchi<br>• <b>Spicy Chicken Burger</b> - Korean fried chicken style<br>• <b>K-BBQ Double Stack</b> - For big appetites!<br>• <b>Tofu Veggie Burger</b> - Vegan option<br><br>Would you like to know more about any specific burger?";
    }
    
    // Matcha Questions
    if (lowerMessage.includes('matcha') || lowerMessage.includes('green tea')) {
        return "Our matcha is premium ceremonial grade from Jeju! 🍵<br><br>• <b>Premium Matcha Latte</b> - Our classic<br>• <b>Iced Matcha Cream</b> - Perfect for hot days<br>• <b>Strawberry Matcha</b> - Sweet & earthy<br>• <b>Brown Sugar Boba Matcha</b> - With chewy boba<br>• <b>Lavender Matcha</b> - Calming & aromatic<br><br>All can be made hot or iced! 🧊";
    }
    
    // Tea Questions
    if (lowerMessage.includes('tea') && !lowerMessage.includes('matcha')) {
        return "We have traditional Korean teas! 🫖<br><br>• <b>Korean Citron Tea (유자차)</b> - Sweet & tangy<br>• <b>Omija Berry Tea (오미자차)</b> - Five-flavor berry<br>• <b>Honey Ginger Tea (꿀생강차)</b> - Warming & soothing<br><br>All our teas are made with authentic Korean ingredients!";
    }
    
    // Price Questions
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
        return "Our prices are very reasonable! 💰<br><br>🍔 Burgers: ₩9,990 - ₩15,990<br>🍵 Matcha drinks: ₩6,990 - ₩8,490<br>🫖 Teas: ₩4,990 - ₩5,990<br><br>Check our menu for specific prices!";
    }
    
    // Vegan/Vegetarian Questions
    if (lowerMessage.includes('vegan') || lowerMessage.includes('vegetarian') || lowerMessage.includes('plant')) {
        return "Yes, we have vegan options! 🌱<br><br>• <b>Tofu Veggie Burger</b> - Crispy tofu with doenjang sauce<br>• All our matcha drinks can be made with oat milk<br>• Our Korean teas are naturally vegan<br><br>Just let us know your preferences!";
    }
    
    // Spicy Questions
    if (lowerMessage.includes('spicy') || lowerMessage.includes('hot') || lowerMessage.includes('mild')) {
        return "We have spice levels for everyone! 🌶️<br><br>🔥 Spicy: Spicy Chicken Burger, Cheese Dakgalbi Burger<br>😊 Mild: Bulgogi Burger, K-BBQ Double Stack<br>🌱 No spice: Tofu Veggie Burger<br><br>We can adjust spice levels on request!";
    }
    
    // Order Questions
    if (lowerMessage.includes('order') || lowerMessage.includes('how to') || lowerMessage.includes('buy')) {
        return "Ordering is easy! 🛒<br><br>1. Browse our menu<br>2. Click 'Add +' on items you want<br>3. Click the cart icon to review<br>4. Click 'Place Order' to confirm<br><br>Your cart is saved automatically! Need help with anything else?";
    }
    
    // Delivery Questions
    if (lowerMessage.includes('delivery') || lowerMessage.includes('deliver')) {
        return "Yes, we offer delivery! 🚗<br><br>• Free delivery for orders over ₩30,000<br>• Delivery fee: ₩3,000 for smaller orders<br>• Delivery time: 30-45 minutes<br>• We deliver within 5km of Gangnam<br><br>Order through our website!";
    }
    
    // Hours/Location
    if (lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('close') || lowerMessage.includes('time')) {
        return "We're open every day! ⏰<br><br>📍 123 Gangnam-daero, Seoul<br>🕘 Mon-Sun: 9AM - 10PM<br>📞 02-1234-5678<br><br>Come visit us anytime!";
    }
    
    // Location
    if (lowerMessage.includes('where') || lowerMessage.includes('location') || lowerMessage.includes('address')) {
        return "We're located in the heart of Seoul! 📍<br><br>Address: 123 Gangnam-daero, Seoul, Korea<br>Near: Gangnam Station Exit 3<br><br>Look for the cute pink storefront with flowers! 🌸";
    }
    
    // Recommendations
    if (lowerMessage.includes('recommend') || lowerMessage.includes('best') || lowerMessage.includes('popular') || lowerMessage.includes('favorite')) {
        return "Great question! Here are our top picks! ⭐<br><br>🍔 Must-try burger: <b>Bulgogi Burger</b> - customers love it!<br>🍵 Best drink: <b>Premium Matcha Latte</b> - so creamy!<br>🆕 New favorite: <b>Brown Sugar Boba Matcha</b><br><br>Can't go wrong with any of these! 😋";
    }
    
    // Allergies
    if (lowerMessage.includes('allerg') || lowerMessage.includes('gluten') || lowerMessage.includes('nut') || lowerMessage.includes('dairy')) {
        return "We take allergies seriously! ⚠️<br><br>Please note our items may contain:<br>• Gluten (burger buns)<br>• Soy (tofu, sauces)<br>• Dairy (cheese, milk)<br>• Sesame<br><br>Let us know your allergies and we'll help you find safe options!";
    }
    
    // Greeting
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('안녕')) {
        return "안녕하세요! Hello! 👋🌸<br><br>Welcome to Blooming Cafe! I'm your friendly assistant. How can I help you today?<br><br>Ask me about:<br>• Our menu 🍔🍵<br>• Prices 💰<br>• Recommendations ⭐<br>• How to order 🛒";
    }
    
    // Thanks
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks') || lowerMessage.includes('감사')) {
        return "You're welcome! 감사합니다! 💕<br><br>Is there anything else I can help you with? Enjoy your visit to Blooming Cafe! 🌸";
    }
    
    // Goodbye
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('see you')) {
        return "Goodbye! 안녕히 가세요! 👋<br><br>Thank you for visiting Blooming Cafe! Come back soon! 🌸💕";
    }
    
    // Default Response
    return "I'm here to help! 🌸 You can ask me about:<br><br>• Our delicious burgers 🍔<br>• Matcha & tea menu 🍵<br>• Prices and recommendations<br>• How to order<br>• Our location & hours<br>• Dietary options (vegan, allergies)<br><br>What would you like to know?";
}

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate menu items on scroll
document.querySelectorAll('.menu-item, .ambiance-card, .gallery-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// ===== WELCOME MODAL =====
const welcomeModal = document.getElementById('welcomeModal');
const modalOverlay = document.getElementById('modalOverlay');
const quickOrderModal = document.getElementById('quickOrderModal');
const quickOrderOverlay = document.getElementById('quickOrderOverlay');

function showWelcome() {
    welcomeModal.classList.add('open');
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeWelcome() {
    welcomeModal.classList.remove('open');
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    localStorage.setItem('welcomeShown', 'true');
}

function showQuickOrder() {
    quickOrderModal.classList.add('open');
    quickOrderOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeQuickOrder() {
    quickOrderModal.classList.remove('open');
    quickOrderOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

function orderCombo() {
    addToCart('Bulgogi Burger', 12.99);
    addToCart('Premium Matcha Latte', 6.99);
    closeQuickOrder();
    showNotification('🎉 Best Combo added to cart!');
    
    // Show discount applied message
    setTimeout(() => {
        showNotification('💰 15% discount applied!');
    }, 1500);
}

// Scroll to section
function scrollToSection(selector) {
    const target = document.querySelector(selector);
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Demo add to cart from features
function showAddToCartDemo() {
    scrollToSection('#burgers');
    setTimeout(() => {
        showNotification('👆 Click "Add +" on any item!');
    }, 800);
}

// Ask chatbot from welcome modal
function askChatbot(question) {
    closeWelcome();
    
    setTimeout(() => {
        if (!chatbotContainer.classList.contains('open')) {
            toggleChatbot();
        }
        
        setTimeout(() => {
            chatInput.value = question;
            sendMessage();
        }, 300);
    }, 300);
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    
    // Add stagger delay to menu items
    document.querySelectorAll('.menu-item').forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Add stagger delay to feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Show welcome modal for first-time visitors
    const welcomeShown = localStorage.getItem('welcomeShown');
    if (!welcomeShown) {
        setTimeout(() => {
            showWelcome();
        }, 1000);
    }
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// ===== SPARKLE EFFECT =====
function createSparkles() {
    const sparklesContainer = document.getElementById('sparkles');
    if (!sparklesContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 5 + 's';
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        sparklesContainer.appendChild(sparkle);
    }
}

// Initialize sparkles
createSparkles();

// ===== RESERVATION SYSTEM =====
let guestCount = 2;

function updateGuests(change) {
    guestCount = Math.max(1, Math.min(10, guestCount + change));
    document.getElementById('guestCount').textContent = guestCount;
}

function submitReservation(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Show success message
    showNotification('🎉 Reservation confirmed! See you soon!');
    
    // Create a nice confirmation modal
    setTimeout(() => {
        alert(`✨ Reservation Confirmed!\n\n👥 Guests: ${guestCount}\n\n감사합니다! We look forward to seeing you!\n\nA confirmation will be sent to your phone.`);
        form.reset();
        guestCount = 2;
        document.getElementById('guestCount').textContent = '2';
    }, 500);
}

// ===== SPECIAL OFFERS =====
function addSpecialToCart(name, price) {
    addToCart(name, price);
    showNotification(`🎁 ${name} added with special discount!`);
}

// ===== ENHANCED ANIMATIONS =====
// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const flowers = document.querySelectorAll('.flower');
    
    flowers.forEach((flower, index) => {
        const speed = 0.1 + (index * 0.02);
        flower.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Mouse trail effect
let mouseX = 0, mouseY = 0;
let trailElements = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function createMouseTrail() {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: linear-gradient(135deg, #FDA4AF, #A7F3D0);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${mouseX}px;
        top: ${mouseY}px;
        transform: translate(-50%, -50%);
        opacity: 0.6;
        transition: opacity 0.5s, transform 0.5s;
    `;
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.transform = 'translate(-50%, -50%) scale(0)';
    }, 50);
    
    setTimeout(() => {
        trail.remove();
    }, 500);
}

// Only on desktop
if (window.innerWidth > 768) {
    setInterval(createMouseTrail, 50);
}

// ===== TYPING EFFECT FOR HERO =====
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const text = counter.textContent;
        const hasPlus = text.includes('+');
        const hasStar = text.includes('★');
        const hasK = text.includes('K');
        
        let target = parseFloat(text.replace(/[^0-9.]/g, ''));
        if (hasK) target = target;
        
        let current = 0;
        const increment = target / 50;
        const suffix = hasPlus ? '+' : (hasStar ? '★' : (hasK ? 'K+' : ''));
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (hasK) {
                    counter.textContent = current.toFixed(1) + suffix;
                } else if (hasStar) {
                    counter.textContent = current.toFixed(1) + suffix;
                } else {
                    counter.textContent = Math.ceil(current) + suffix;
                }
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = text;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    heroObserver.observe(heroStats);
}

// ===== IMAGE LAZY LOADING WITH BLUR =====
document.querySelectorAll('.menu-item img, .gallery-item img').forEach(img => {
    img.style.filter = 'blur(10px)';
    img.style.transition = 'filter 0.5s ease';
    
    img.onload = () => {
        img.style.filter = 'blur(0)';
    };
});

