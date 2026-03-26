// Configuration
const CONFIG = {
    phoneNumber: '052-222-0060',
    whatsappNumber: '+972522220060',
    whatsappMessage: 'שלום אלירן, אני מעוניין בשירותי אינסטלציה/חשמל'
};

// Update phone number display
function updatePhoneDisplay() {
    const phoneElement = document.getElementById('phone-number');
    if (CONFIG.phoneNumber) {
        phoneElement.textContent = CONFIG.phoneNumber;
    }
}

// Create WhatsApp link
function createWhatsAppLink() {
    const message = encodeURIComponent(CONFIG.whatsappMessage);
    return `https://wa.me/${CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${message}`;
}

// Update all WhatsApp buttons
function updateWhatsAppButtons() {
    const whatsappLink = createWhatsAppLink();
    
    // Update floating button
    const floatingBtn = document.getElementById('whatsapp-float');
    if (floatingBtn) {
        floatingBtn.href = whatsappLink;
    }
    
    // Update main WhatsApp button
    const mainBtn = document.getElementById('whatsapp-btn');
    if (mainBtn) {
        mainBtn.href = whatsappLink;
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for animations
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

// Observe service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Hide logo image if not found
const logoImg = document.getElementById('logo-img');
if (logoImg) {
    logoImg.onerror = function() {
        this.style.display = 'none';
    };
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updatePhoneDisplay();
    updateWhatsAppButtons();
    initCounters();
    initFAQ();
});

// Counter Animation for Stats
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const increment = target / speed;
                
                const updateCount = () => {
                    const count = +counter.innerText;
                    
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Function to update configuration (will be called when phone number is added)
function updateConfig(phoneNumber) {
    CONFIG.phoneNumber = phoneNumber;
    updatePhoneDisplay();
    updateWhatsAppButtons();
}
