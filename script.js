// Search functionality
const searchInput = document.getElementById('searchInput');
const searchInputCompact = document.getElementById('searchInputCompact');
const searchButton = document.getElementById('searchButtonMain');
const searchButtonCompact = document.getElementById('searchButtonCompact');
const searchResults = document.getElementById('searchResults');
const productsGrid = document.getElementById('productsGrid');
const productCards = document.querySelectorAll('.product-card');

// Sync search inputs
function syncSearchInputs(sourceInput, targetInput) {
    if (targetInput && sourceInput) {
        targetInput.value = sourceInput.value;
    }
}

// Search function
function performSearch(searchValue = null) {
    const searchTerm = (searchValue || searchInput.value || searchInputCompact.value).toLowerCase().trim();
    
    // Sync both inputs
    if (searchInput.value !== searchTerm) searchInput.value = searchTerm;
    if (searchInputCompact.value !== searchTerm) searchInputCompact.value = searchTerm;
    
    if (searchTerm === '') {
        // Show all products
        productCards.forEach(card => {
            card.classList.remove('hidden');
            card.style.animation = 'fadeInUp 0.6s ease-out';
        });
        searchResults.textContent = '';
        return;
    }
    
    let visibleCount = 0;
    let matches = [];
    
    productCards.forEach(card => {
        const title = card.querySelector('.product-title').textContent.toLowerCase();
        const description = card.querySelector('.product-description').textContent.toLowerCase();
        const category = card.getAttribute('data-category').toLowerCase();
        const material = card.getAttribute('data-material').toLowerCase();
        const style = card.getAttribute('data-style').toLowerCase();
        const tag = card.querySelector('.product-tag').textContent.toLowerCase();
        
        // Check if search term matches any field
        const matchesSearch = 
            title.includes(searchTerm) ||
            description.includes(searchTerm) ||
            category.includes(searchTerm) ||
            material.includes(searchTerm) ||
            style.includes(searchTerm) ||
            tag.includes(searchTerm);
        
        if (matchesSearch) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeInUp 0.6s ease-out';
            visibleCount++;
            matches.push(card);
        } else {
            card.classList.add('hidden');
        }
    });
    
    // Display search results message
    const displayTerm = searchTerm || searchInput.value || searchInputCompact.value;
    if (visibleCount === 0) {
        searchResults.innerHTML = `
            <p style="color: var(--text-gray); font-size: 1.1rem; margin-top: 1rem;">
                No se encontraron resultados para "<strong>${displayTerm}</strong>"
            </p>
        `;
    } else {
        searchResults.innerHTML = `
            <p style="color: var(--primary-pink); font-size: 1.1rem; margin-top: 1rem; font-weight: 600;">
                Se encontraron ${visibleCount} resultado${visibleCount !== 1 ? 's' : ''} para "<strong>${displayTerm}</strong>"
            </p>
        `;
    }
}

// ============================================
// COMPACT SEARCH FUNCTIONALITY
// ============================================
const searchBoxMain = document.getElementById('searchBoxMain');
const searchBoxCompact = document.getElementById('searchBoxCompact');
const productsSection = document.getElementById('productos');
const searchSection = document.querySelector('.search-section');

function checkSearchBoxState() {
    if (!searchBoxCompact || !productsSection) return;
    
    const productsRect = productsSection.getBoundingClientRect();
    const aboutSection = document.getElementById('sobre-nosotros');
    const contactSection = document.getElementById('contacto');
    const favoritesSection = document.getElementById('favoritos');
    const windowHeight = window.innerHeight;
    const scrollY = window.scrollY;
    
    // Get positions of other sections
    const aboutRect = aboutSection ? aboutSection.getBoundingClientRect() : null;
    const contactRect = contactSection ? contactSection.getBoundingClientRect() : null;
    const favoritesRect = favoritesSection ? favoritesSection.getBoundingClientRect() : null;
    
    // Check if we're actually inside products section (not just visible, but actively viewing it)
    const searchSectionRect = searchSection ? searchSection.getBoundingClientRect() : null;
    const isPastSearchSection = searchSectionRect ? searchSectionRect.bottom < 0 : false;
    const isInProductsArea = productsRect.top < windowHeight * 0.5 && productsRect.bottom > windowHeight * 0.3;
    
    // Check if we're in other sections (should hide search)
    const isInAboutSection = aboutRect && aboutRect.top < windowHeight * 0.7 && aboutRect.bottom > 0;
    const isInContactSection = contactRect && contactRect.top < windowHeight * 0.7 && contactRect.bottom > 0;
    const isInFavoritesSection = favoritesRect && favoritesRect.top < windowHeight * 0.7 && favoritesRect.bottom > 0;
    const isInOtherSection = isInAboutSection || isInContactSection || isInFavoritesSection;
    
    // Check if we've scrolled past products section completely
    const isPastProductsSection = productsRect.bottom < 50;
    
    // Show compact search only when:
    // - Past the initial search section
    // - Inside products section
    // - Not in other sections
    // - Not past products section
    if (isPastSearchSection && isInProductsArea && !isInOtherSection && !isPastProductsSection) {
        searchBoxCompact.classList.add('visible');
    } else {
        // Hide compact search when not in products section, in other sections, or past products section
        searchBoxCompact.classList.remove('visible');
        searchBoxCompact.classList.remove('expanded');
    }
}

// Event listeners for main search box
if (searchInput && searchButton) {
    searchInput.addEventListener('input', () => {
        syncSearchInputs(searchInput, searchInputCompact);
        performSearch();
    });
    
    searchButton.addEventListener('click', (e) => {
        e.preventDefault();
        performSearch();
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });
}

// Event listeners for compact search box
if (searchInputCompact && searchButtonCompact && searchBoxCompact) {
    searchInputCompact.addEventListener('focus', () => {
        searchBoxCompact.classList.add('expanded');
    });
    
    searchInputCompact.addEventListener('blur', () => {
        setTimeout(() => {
            if (!searchBoxCompact.matches(':focus-within') && searchInputCompact.value.trim() === '') {
                searchBoxCompact.classList.remove('expanded');
            }
        }, 200);
    });
    
    searchInputCompact.addEventListener('input', () => {
        syncSearchInputs(searchInputCompact, searchInput);
        performSearch();
    });
    
    searchButtonCompact.addEventListener('click', (e) => {
        e.preventDefault();
        performSearch();
        // Collapse after search if input is empty
        setTimeout(() => {
            if (searchInputCompact.value.trim() === '') {
                searchBoxCompact.classList.remove('expanded');
                searchInputCompact.blur();
            }
        }, 300);
    });
    
    searchInputCompact.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch();
        }
    });
}

// Check scroll position
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(checkSearchBoxState, 50);
});
// Solo verificar el estado después de que el usuario haya comenzado a hacer scroll
// No verificar en load para que el buscador principal siempre esté visible al inicio
let hasScrolled = false;
window.addEventListener('scroll', () => {
    hasScrolled = true;
}, { once: true });

// Event listeners are already set up above for both search boxes

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 30px rgba(255, 107, 157, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(255, 107, 157, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // Show success message (in a real app, this would send to a server)
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            contactForm.reset();
        } else {
            alert('Por favor, completa todos los campos.');
        }
    });
}

// Intersection Observer for fade-in animations on scroll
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

// Observe sections for scroll animations
document.querySelectorAll('.products-section, .about-section, .contact-section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
});

// Add hover effect to product cards (only when not hovering overlay)
productCards.forEach(card => {
    card.addEventListener('mouseenter', function(e) {
        // Don't apply if hovering over overlay
        if (e.target.closest('.product-overlay')) {
            return;
        }
        // Only apply if 3D effect is not active
        if (!this.style.transform || !this.style.transform.includes('perspective')) {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    card.addEventListener('mouseleave', function(e) {
        // Only reset if not leaving to overlay
        if (!e.relatedTarget || !e.relatedTarget.closest('.product-overlay')) {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        }
    });
});

// Add click effect to CTA button
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Initialize - show all products on load
window.addEventListener('DOMContentLoaded', () => {
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Initialize dynamic effects
    initCustomCursor();
    initParticles();
    initParallax();
    initViewDetailsButtons();
    initFavorites();
    updateFavoritesCount();
});

// ============================================
// CUSTOM CURSOR EFFECT
// ============================================
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (!cursor || !follower) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    // Smooth follower animation
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .product-card, .cta-button');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.6)';
            cursor.style.borderColor = 'var(--gold)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'var(--primary-pink)';
        });
    });
}

// ============================================
// PARTICLES SYSTEM
// ============================================
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    const particleCount = 50;
    const colors = ['#ff6b9d', '#ffb3d1', '#d4af37', '#f5e6d3'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 4 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.left = left + '%';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        container.appendChild(particle);
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================
function initParallax() {
    const hero = document.querySelector('.hero');
    const floatingElements = document.querySelectorAll('.floating-circle');
    
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        // Parallax for hero
        if (scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${rate}px)`;
        }
        
        // Parallax for floating circles
        floatingElements.forEach((circle, index) => {
            const speed = (index + 1) * 0.2;
            const yPos = -(scrolled * speed);
            circle.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ============================================
// VIEW DETAILS BUTTONS
// ============================================
function initViewDetailsButtons() {
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    const modal = document.getElementById('productModal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    // Open modal function
    function openModal(productCard) {
        const title = productCard.querySelector('.product-title').textContent;
        const description = productCard.querySelector('.product-description').textContent;
        const category = productCard.getAttribute('data-category');
        const material = productCard.getAttribute('data-material');
        const style = productCard.getAttribute('data-style');
        const imageEmoji = productCard.querySelector('.image-placeholder').textContent;
        
        // Fill modal with product data
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalDescription').textContent = description;
        document.getElementById('modalCategory').textContent = category.charAt(0).toUpperCase() + category.slice(1);
        document.getElementById('modalMaterial').textContent = material.charAt(0).toUpperCase() + material.slice(1);
        document.getElementById('modalStyle').textContent = style.charAt(0).toUpperCase() + style.slice(1);
        document.getElementById('modalImage').textContent = imageEmoji;
        
        // Check if product is in favorites and update button
        const favoriteBtn = document.querySelector('.favorite-btn');
        if (favoriteBtn) {
            const favorites = JSON.parse(localStorage.getItem('joyeriaFavorites') || '[]');
            if (favorites.includes(title)) {
                favoriteBtn.classList.add('active');
                favoriteBtn.textContent = '❤️ En Favoritos';
            } else {
                favoriteBtn.classList.remove('active');
                favoriteBtn.textContent = '❤️ Favorito';
            }
        }
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close modal function
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // ============================================
    // DOBLE CLIC EN PRODUCT CARDS PARA ABRIR MODAL
    // ============================================
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('dblclick', function(e) {
            // Prevenir que se abra si se hace doble clic en botones internos
            if (!e.target.closest('.view-details') && modal) {
                openModal(this);
            }
        });
        
        // También en móviles con doble tap
        let lastTap = 0;
        card.addEventListener('touchend', function(e) {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            
            if (tapLength < 500 && tapLength > 0) {
                // Doble tap detectado
                if (!e.target.closest('.view-details') && modal) {
                    e.preventDefault();
                    openModal(this);
                }
            }
            lastTap = currentTime;
        });
    });
    
    // Event listeners for view details buttons
    viewDetailsButtons.forEach(button => {
        // Use mousedown instead of click for better reliability
        button.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productCard = button.closest('.product-card');
            if (productCard && modal) {
                openModal(productCard);
            }
        });
        
        // Also handle touch events for mobile
        button.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productCard = button.closest('.product-card');
            if (productCard && modal) {
                openModal(productCard);
            }
        });
    });
    
    // Close modal events
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Modal button functionality (using event delegation)
    modal.addEventListener('click', function(e) {
        // Contact button
        if (e.target.classList.contains('contact-btn')) {
            closeModal();
            // Scroll to contact section
            setTimeout(() => {
                const contactSection = document.getElementById('contacto');
                if (contactSection) {
                    const headerOffset = 80;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 300);
        }
        
        // Favorite button
        if (e.target.classList.contains('favorite-btn')) {
            const favoriteBtn = e.target;
            const productTitle = document.getElementById('modalTitle').textContent;
            
            // Get or create favorites array from localStorage
            let favorites = JSON.parse(localStorage.getItem('joyeriaFavorites') || '[]');
            
            favoriteBtn.classList.toggle('active');
            if (favoriteBtn.classList.contains('active')) {
                // Add to favorites
                if (!favorites.includes(productTitle)) {
                    favorites.push(productTitle);
                    localStorage.setItem('joyeriaFavorites', JSON.stringify(favorites));
                    favoriteBtn.textContent = '❤️ En Favoritos';
                    showNotification('✨ Producto agregado a favoritos!', 'success');
                }
            } else {
                // Remove from favorites
                favorites = favorites.filter(item => item !== productTitle);
                localStorage.setItem('joyeriaFavorites', JSON.stringify(favorites));
                favoriteBtn.textContent = '❤️ Favorito';
                showNotification('Producto removido de favoritos', 'info');
            }
            
            // Update favorites count and display
            updateFavoritesCount();
            updateFavoritesDisplay();
        }
    });
}

// ============================================
// FAVORITES SYSTEM
// ============================================
function initFavorites() {
    updateFavoritesDisplay();
    
    // Update favorites when they change
    window.addEventListener('storage', () => {
        updateFavoritesDisplay();
        updateFavoritesCount();
    });
}

function updateFavoritesCount() {
    const favorites = JSON.parse(localStorage.getItem('joyeriaFavorites') || '[]');
    const countBadge = document.getElementById('favoritosCount');
    const countBadgeMobile = document.getElementById('favoritosCountMobile');
    
    if (countBadge) {
        countBadge.textContent = favorites.length;
        if (favorites.length > 0) {
            countBadge.style.display = 'inline-block';
        } else {
            countBadge.style.display = 'none';
        }
    }
    
    // Actualizar contador mobile
    if (countBadgeMobile) {
        countBadgeMobile.textContent = favorites.length;
        if (favorites.length > 0) {
            countBadgeMobile.style.display = 'inline-block';
        } else {
            countBadgeMobile.style.display = 'none';
        }
    }
}

function updateFavoritesDisplay() {
    const favorites = JSON.parse(localStorage.getItem('joyeriaFavorites') || '[]');
    const container = document.getElementById('favoritesContainer');
    
    if (!container) return;
    
    if (favorites.length === 0) {
        container.innerHTML = '<p class="no-favorites">Aún no tienes productos favoritos. ¡Explora la colección y agrega tus favoritos!</p>';
        return;
    }
    
    // Find matching products
    const productCards = document.querySelectorAll('.product-card');
    const favoriteItems = [];
    
    favorites.forEach(favoriteTitle => {
        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent;
            if (title === favoriteTitle) {
                const description = card.querySelector('.product-description').textContent;
                const imageEmoji = card.querySelector('.image-placeholder').textContent;
                favoriteItems.push({ title, description, imageEmoji, card });
            }
        });
    });
    
    if (favoriteItems.length === 0) {
        container.innerHTML = '<p class="no-favorites">No se encontraron los productos favoritos. Puede que hayan sido eliminados.</p>';
        return;
    }
    
    container.innerHTML = favoriteItems.map(item => `
        <div class="favorite-item">
            <div class="favorite-item-info">
                <h3>${item.imageEmoji} ${item.title}</h3>
                <p>${item.description}</p>
            </div>
            <div class="favorite-item-actions">
                <button class="view-favorite-btn" data-title="${item.title}">Ver Detalles</button>
                <button class="remove-favorite-btn" data-title="${item.title}">Eliminar</button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners
    container.querySelectorAll('.view-favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            const matchingCard = Array.from(productCards).find(card => 
                card.querySelector('.product-title').textContent === title
            );
            if (matchingCard) {
                const modal = document.getElementById('productModal');
                const viewDetailsBtn = matchingCard.querySelector('.view-details');
                if (viewDetailsBtn && modal) {
                    // Scroll to product first
                    matchingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    setTimeout(() => {
                        viewDetailsBtn.click();
                    }, 500);
                }
            }
        });
    });
    
    container.querySelectorAll('.remove-favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const title = this.getAttribute('data-title');
            let favorites = JSON.parse(localStorage.getItem('joyeriaFavorites') || '[]');
            favorites = favorites.filter(item => item !== title);
            localStorage.setItem('joyeriaFavorites', JSON.stringify(favorites));
            updateFavoritesDisplay();
            updateFavoritesCount();
            showNotification('Producto removido de favoritos', 'info');
        });
    });
}


// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b9d, #ffb3d1);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(255, 107, 157, 0.4);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        font-weight: 600;
        max-width: 300px;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// ENHANCED SCROLL ANIMATIONS
// ============================================
const observerOptionsEnhanced = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const enhancedObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
            entry.target.classList.add('animated');
        }
    });
}, observerOptionsEnhanced);

// Observe all animated elements
document.querySelectorAll('.product-card, .value-item, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px) scale(0.95)';
    el.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    enhancedObserver.observe(el);
});

// ============================================
// MOUSE TRACKING EFFECTS (3D Tilt) - Reduced intensity
// ============================================
document.querySelectorAll('.product-card').forEach(card => {
    const overlay = card.querySelector('.product-overlay');
    let isOverOverlay = false;
    
    // Track when mouse enters overlay area
    if (overlay) {
        overlay.addEventListener('mouseenter', () => {
            isOverOverlay = true;
            // Ensure overlay is always clickable
            overlay.style.pointerEvents = 'auto';
        });
        
        overlay.addEventListener('mouseleave', () => {
            isOverOverlay = false;
        });
    }
    
    card.addEventListener('mousemove', function(e) {
        // Don't apply 3D effect if hovering over overlay or button
        if (e.target.closest('.product-overlay') || e.target.closest('.view-details') || isOverOverlay) {
            // Reset transform when over overlay
            this.style.transform = 'translateY(-10px) scale(1.02)';
            return;
        }
        
        // Check if overlay is visible using computed style
        if (overlay) {
            const overlayStyle = window.getComputedStyle(overlay);
            if (parseFloat(overlayStyle.opacity) > 0.3) {
                // Reset transform when overlay is visible
                this.style.transform = 'translateY(-10px) scale(1.02)';
                return;
            }
        }
        
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Reduced tilt effect (divided by 20 instead of 10)
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        isOverOverlay = false;
    });
});

// ============================================
// ENHANCED SEARCH WITH ANIMATIONS
// ============================================
const originalPerformSearch = performSearch;
window.performSearch = function() {
    originalPerformSearch();
    
    // Animate visible cards
    const visibleCards = document.querySelectorAll('.product-card:not(.hidden)');
    visibleCards.forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = `fadeInScale 0.5s ease-out ${index * 0.05}s both`;
        }, 10);
    });
};

// ============================================
// SMOOTH PAGE TRANSITIONS
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// ENHANCED BUTTON INTERACTIONS
// ============================================
document.querySelectorAll('.cta-button, .submit-button, .view-details').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    button.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0) scale(0.98)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('a');
    
    if (menuToggle && navMenu) {
        // Toggle menu
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on window resize if it's open and screen is large
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// Mobile Touch Handling for Product Cards
document.addEventListener('DOMContentLoaded', function() {
    // Check if device is mobile
    const isMobile = window.innerWidth <= 768 || ('ontouchstart' in window);
    
    if (isMobile) {
        const productCards = document.querySelectorAll('.product-card');
        const modal = document.getElementById('productModal');
        
        // Function to open modal (reuse from initViewDetailsButtons)
        function openModalFromCard(productCard) {
            if (!modal) return;
            
            const title = productCard.querySelector('.product-title').textContent;
            const description = productCard.querySelector('.product-description').textContent;
            const category = productCard.getAttribute('data-category');
            const material = productCard.getAttribute('data-material');
            const style = productCard.getAttribute('data-style');
            const imageEmoji = productCard.querySelector('.image-placeholder').textContent;
            
            // Fill modal with product data
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalDescription').textContent = description;
            document.getElementById('modalCategory').textContent = category.charAt(0).toUpperCase() + category.slice(1);
            document.getElementById('modalMaterial').textContent = material.charAt(0).toUpperCase() + material.slice(1);
            document.getElementById('modalStyle').textContent = style.charAt(0).toUpperCase() + style.slice(1);
            document.getElementById('modalImage').textContent = imageEmoji;
            
            // Check if product is in favorites and update button
            const favoriteBtn = document.querySelector('.favorite-btn');
            if (favoriteBtn) {
                const favorites = JSON.parse(localStorage.getItem('joyeriaFavorites') || '[]');
                if (favorites.includes(title)) {
                    favoriteBtn.classList.add('active');
                    favoriteBtn.textContent = '❤️ En Favoritos';
                } else {
                    favoriteBtn.classList.remove('active');
                    favoriteBtn.textContent = '❤️ Favorito';
                }
            }
            
            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        productCards.forEach(card => {
            let touchStartTime = 0;
            let touchStartX = 0;
            let touchStartY = 0;
            let hasMoved = false;
            let lastTapTime = 0;
            let lastTapCard = null;
            let singleTapTimeout = null;
            const doubleTapDelay = 400; // ms between taps for double tap
            
            // Get the product image element
            const productImage = card.querySelector('.product-image');
            
            // Helper function to check if touch is on image
            function isTouchOnImage(touchX, touchY) {
                if (!productImage) return false;
                const rect = productImage.getBoundingClientRect();
                return (
                    touchX >= rect.left &&
                    touchX <= rect.right &&
                    touchY >= rect.top &&
                    touchY <= rect.bottom
                );
            }
            
            // Handle touch start
            card.addEventListener('touchstart', function(e) {
                touchStartTime = Date.now();
                const touch = e.touches[0];
                touchStartX = touch.clientX;
                touchStartY = touch.clientY;
                hasMoved = false;
            }, { passive: true });
            
            // Handle touch move (to detect scrolling)
            card.addEventListener('touchmove', function(e) {
                const touch = e.touches[0];
                const deltaX = Math.abs(touch.clientX - touchStartX);
                const deltaY = Math.abs(touch.clientY - touchStartY);
                
                // If moved more than 10px, consider it a scroll
                if (deltaX > 10 || deltaY > 10) {
                    hasMoved = true;
                    // Cancel any pending single tap
                    if (singleTapTimeout) {
                        clearTimeout(singleTapTimeout);
                        singleTapTimeout = null;
                    }
                }
            }, { passive: true });
            
            // Handle touch end
            card.addEventListener('touchend', function(e) {
                const touchEndTime = Date.now();
                const touchDuration = touchEndTime - touchStartTime;
                const touch = e.changedTouches[0];
                const touchEndX = touch.clientX;
                const touchEndY = touch.clientY;
                
                // Calculate distance moved
                const deltaX = Math.abs(touchEndX - touchStartX);
                const deltaY = Math.abs(touchEndY - touchStartY);
                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                
                // Check if touch was on the product image
                const isOnImage = isTouchOnImage(touchEndX, touchEndY);
                
                // If it's a quick tap (less than 300ms) and didn't move much (less than 15px)
                // and user didn't scroll
                if (touchDuration < 300 && distance < 15 && !hasMoved) {
                    const currentTime = Date.now();
                    const timeSinceLastTap = currentTime - lastTapTime;
                    
                    // Check for double tap on image
                    if (isOnImage && timeSinceLastTap < doubleTapDelay && lastTapCard === this) {
                        e.preventDefault();
                        e.stopPropagation();
                        
                        // Cancel any pending single tap
                        if (singleTapTimeout) {
                            clearTimeout(singleTapTimeout);
                            singleTapTimeout = null;
                        }
                        
                        // Double tap detected on image - open modal immediately
                        openModalFromCard(this);
                        lastTapTime = 0;
                        lastTapCard = null;
                        return;
                    }
                    
                    // Store tap info for potential double tap
                    lastTapTime = currentTime;
                    lastTapCard = isOnImage ? this : null;
                    
                    // Handle single tap
                    if (isOnImage) {
                        // Single tap on image - wait to see if it's a double tap
                        e.preventDefault();
                        e.stopPropagation();
                        
                        // Cancel any previous single tap timeout
                        if (singleTapTimeout) {
                            clearTimeout(singleTapTimeout);
                        }
                        
                        // Wait to see if it's a double tap, then open
                        singleTapTimeout = setTimeout(() => {
                            // Only open if this was still the last tap (no double tap came)
                            if (lastTapTime === currentTime && lastTapCard === this) {
                                openModalFromCard(this);
                            }
                            singleTapTimeout = null;
                        }, doubleTapDelay);
                    } else {
                        // Single tap on card (not image) - open immediately
                        e.preventDefault();
                        e.stopPropagation();
                        openModalFromCard(this);
                    }
                } else {
                    // Reset double tap tracking if moved or took too long
                    lastTapTime = 0;
                    lastTapCard = null;
                    if (singleTapTimeout) {
                        clearTimeout(singleTapTimeout);
                        singleTapTimeout = null;
                    }
                }
            }, { passive: false });
            
            // Handle touch cancel (e.g., user scrolls)
            card.addEventListener('touchcancel', function() {
                hasMoved = false;
                lastTapTime = 0;
                lastTapCard = null;
                if (singleTapTimeout) {
                    clearTimeout(singleTapTimeout);
                    singleTapTimeout = null;
                }
            }, { passive: true });
        });
    }
});

