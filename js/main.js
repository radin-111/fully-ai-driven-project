// Tea House Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
    
    // Product category filtering
    const categoryTabs = document.querySelectorAll('.category-tab');
    const productCards = document.querySelectorAll('.product-card');
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            categoryTabs.forEach(t => t.classList.remove('active', 'bg-green-700', 'text-white'));
            categoryTabs.forEach(t => t.classList.add('bg-gray-200', 'hover:bg-green-700', 'hover:text-white'));
            
            // Add active class to clicked tab
            this.classList.add('active', 'bg-green-700', 'text-white');
            this.classList.remove('bg-gray-200', 'hover:bg-green-700', 'hover:text-white');
            
            const category = this.getAttribute('data-category');
            
            // Show/hide products based on category
            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('header nav a');
    
    function highlightNavLink() {
        const scrollPosition = window.scrollY + 100; // Offset for header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-green-700');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('text-green-700');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // Initialize AOS (Animate On Scroll) if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true
        });
    }
    
    // Form submission handling (prevent default for demo)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submission is disabled in this demo. In a real application, this would submit the form data.');
        });
    });
    
    // Add to cart button functionality
const addToCartButtons = document.querySelectorAll('button');
    addToCartButtons.forEach(button => {
    if (button.textContent.includes('Add to Cart')) {
        button.addEventListener('click', function() {
            // Create a notification element
            const notification = document.createElement('div');
            notification.className = 'fixed top-4 right-4 bg-green-700 text-white px-4 py-2 rounded-lg shadow-lg z-50 transform transition-all duration-500 translate-y-0 opacity-0';
            notification.textContent = 'Item added to cart!';
            document.body.appendChild(notification);
            
            // Show notification
            setTimeout(() => {
                notification.classList.remove('translate-y-0', 'opacity-0');
                notification.classList.add('translate-y-2', 'opacity-100');
            }, 100);
            
            // Hide and remove notification
            setTimeout(() => {
                notification.classList.remove('translate-y-2', 'opacity-100');
                notification.classList.add('translate-y-0', 'opacity-0');
                
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        });
    }
});
});

// Helper function for button text matching
NodeList.prototype.forEach = Array.prototype.forEach;
HTMLCollection.prototype.forEach = Array.prototype.forEach;

if (!Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
}

if (!NodeList.prototype.forEach) {
    NodeList.prototype.forEach = function(callback, thisArg) {
        thisArg = thisArg || window;
        for (let i = 0; i < this.length; i++) {
            callback.call(thisArg, this[i], i, this);
        }
    };
}

// Fix SVG images if they're not displaying correctly
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[src$=".svg"]');
    images.forEach(img => {
        // Ensure SVG images are displayed properly
        img.onerror = function() {
            // If image fails to load, add a fallback background color
            this.style.backgroundColor = '#f0f9e8';
            this.style.padding = '1rem';
            this.style.borderRadius = '0.5rem';
            this.alt = 'Tea Image (SVG not loaded)';
        };
    });
});