/**
 * Animation System
 * Handles all scroll-triggered and hover animations
 */

class AnimationSystem {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        this.animations = [];
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupTextReveal();
        this.setupParallax();
    }
    
    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.handleElementInView(entry.target);
                }
            });
        }, this.observerOptions);
    }
    
    setupScrollAnimations() {
        // Elements that should animate on scroll
        const scrollElements = document.querySelectorAll(
            '.skill-category, .project-card, .timeline-item, .cert-card, .detail-card'
        );
        
        scrollElements.forEach((element, index) => {
            element.classList.add('fade-in');
            element.style.setProperty('--animation-delay', `${index * 0.1}s`);
            this.observer.observe(element);
        });
    }
    
    setupHoverAnimations() {
        // Card hover effects
        const hoverCards = document.querySelectorAll('.project-card, .skill-category, .detail-card');
        
        hoverCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.animateCardHover(e.currentTarget);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.resetCardHover(e.currentTarget);
            });
        });
        
        // Button hover effects
        const buttons = document.querySelectorAll('.btn, .project-link');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.animateButtonHover(e.currentTarget);
            });
            
            button.addEventListener('mouseleave', (e) => {
                this.resetButtonHover(e.currentTarget);
            });
        });
        
        // Social link hover effects
        const socialLinks = document.querySelectorAll('.social-link');
        
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', (e) => {
                this.animateSocialHover(e.currentTarget);
            });
            
            link.addEventListener('mouseleave', (e) => {
                this.resetSocialHover(e.currentTarget);
            });
        });
    }
    
    setupTextReveal() {
        const textElements = document.querySelectorAll('.section-title, .hero-title, .about-title');
        
        textElements.forEach(element => {
            const text = element.textContent;
            element.innerHTML = '';
            
            for (let i = 0; i < text.length; i++) {
                const span = document.createElement('span');
                span.textContent = text[i];
                span.style.display = 'inline-block';
                span.style.opacity = '0';
                span.style.transform = 'translateY(20px)';
                span.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
                element.appendChild(span);
            }
            
            this.observer.observe(element);
        });
    }
    
    setupParallax() {
        const parallaxElements = document.querySelectorAll('.floating-element, .hero-visual');
        
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            parallaxElements.forEach(element => {
                const speed = element.classList.contains('floating-element') ? 0.02 : 0.01;
                const x = (mouseX - 0.5) * speed * 100;
                const y = (mouseY - 0.5) * speed * 100;
                
                element.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
    
    handleElementInView(element) {
        if (element.classList.contains('fade-in')) {
            element.classList.add('visible');
        }
        
        // Text reveal animation
        if (element.classList.contains('section-title') || 
            element.classList.contains('hero-title') || 
            element.classList.contains('about-title')) {
            
            const spans = element.querySelectorAll('span');
            spans.forEach((span, index) => {
                setTimeout(() => {
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0)';
                }, index * 50);
            });
        }
        
        // Skill bars animation
        if (element.classList.contains('skill-item')) {
            const progressBar = element.querySelector('.skill-progress');
            if (progressBar) {
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 300);
            }
        }
        
        // Stop observing after animation
        this.observer.unobserve(element);
    }
    
    animateCardHover(card) {
        card.style.transform = 'translateY(-8px) scale(1.02)';
        card.style.boxShadow = '0 20px 40px rgba(99, 102, 241, 0.2)';
        
        // Add glow effect
        const glow = document.createElement('div');
        glow.className = 'card-glow';
        glow.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at center, rgba(99, 102, 241, 0.1), transparent 70%);
            border-radius: inherit;
            pointer-events: none;
            z-index: -1;
        `;
        card.appendChild(glow);
    }
    
    resetCardHover(card) {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '';
        
        const glow = card.querySelector('.card-glow');
        if (glow) {
            glow.remove();
        }
    }
    
    animateButtonHover(button) {
        if (button.disabled) return;
        
        button.style.transform = 'translateY(-2px)';
        
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
    
    resetButtonHover(button) {
        button.style.transform = 'translateY(0)';
    }
    
    animateSocialHover(link) {
        link.style.transform = 'translateY(-4px) rotate(5deg)';
        
        // Add pulse animation
        link.style.animation = 'pulse 0.5s ease-in-out';
        
        setTimeout(() => {
            link.style.animation = '';
        }, 500);
    }
    
    resetSocialHover(link) {
        link.style.transform = 'translateY(0) rotate(0)';
    }
    
    // Utility method to add CSS for animations
    injectAnimationCSS() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            @keyframes pulse {
                0%, 100% {
                    transform: translateY(-4px) rotate(5deg) scale(1);
                }
                50% {
                    transform: translateY(-4px) rotate(5deg) scale(1.1);
                }
            }
            
            .fade-in {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease var(--animation-delay, 0s), 
                            transform 0.6s ease var(--animation-delay, 0s);
            }
            
            .fade-in.visible {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize animation system
document.addEventListener('DOMContentLoaded', () => {
    const animationSystem = new AnimationSystem();
    animationSystem.injectAnimationCSS();
    
    // Additional animation triggers
    setupScrollProgress();
    setupCounterAnimations();
    setupBackgroundEffects();
});

// Scroll progress indicator
function setupScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #6366f1, #8b5cf6);
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });
}

// Counter animations for stats
function setupCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.textContent);
                animateCounter(element, 0, target, 2000);
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => {
        observer.observe(number);
    });
}

function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.textContent.includes('+') ? '+' : '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Background effects
function setupBackgroundEffects() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    // Create animated background elements
    for (let i = 0; i < 20; i++) {
        const dot = document.createElement('div');
        dot.className = 'bg-dot';
        dot.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(99, 102, 241, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: floatDot ${Math.random() * 20 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
            pointer-events: none;
        `;
        heroSection.appendChild(dot);
    }
    
    // Add CSS for floating dots
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatDot {
            0%, 100% {
                transform: translateY(0) translateX(0);
            }
            25% {
                transform: translateY(-20px) translateX(10px);
            }
            50% {
                transform: translateY(-10px) translateX(20px);
            }
            75% {
                transform: translateY(10px) translateX(-10px);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Mouse move effect
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const dots = document.querySelectorAll('.bg-dot');
        dots.forEach((dot, index) => {
            const speed = 0.5 + (index % 3) * 0.5;
            const x = (mouseX - 0.5) * speed * 20;
            const y = (mouseY - 0.5) * speed * 20;
            
            dot.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

// Page transition effects
function setupPageTransitions() {
    // Store current page state
    let currentPage = window.location.pathname;
    
    // Intercept link clicks for smooth transitions
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link || link.target === '_blank' || link.href.includes('mailto:') || link.href.includes('tel:')) {
            return;
        }
        
        const href = link.getAttribute('href');
        if (href && href.startsWith('/') && href !== currentPage) {
            e.preventDefault();
            
            // Add page transition
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.3s ease';
            
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        }
    });
    
    // Handle browser back/forward
    window.addEventListener('popstate', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 10);
    });
}

// Initialize on page load
window.addEventListener('load', () => {
    // Add loaded class for any post-load animations
    document.body.classList.add('loaded');
    
    // Remove initial loading styles
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.3s ease';
    }, 100);
});