/**
 * Portfolio Main JavaScript
 * Contains core functionality and initialization
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🚀 Portfolio Loaded', 'color: #6366f1; font-size: 18px; font-weight: bold;');
    
    // Initialize all modules
    initPreloader();
    initTheme();
    initNavigation();
    initMobileMenu();
    initTypingAnimation();
    initSmoothScrolling();
    initScrollAnimations();
    initSkillAnimations();
    initCurrentYear();
    initProjectModals();
    initResumeDownload();
    initSocialShare();
    initPerformanceMonitoring();
});

// ===== PRELOADER =====
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (!preloader) return;
    
    // Hide preloader after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            
            // Remove from DOM after animation
            setTimeout(() => {
                preloader.remove();
            }, 500);
        }, 1000);
    });
}

// ===== THEME TOGGLE =====
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('i');
    
    if (!themeToggle || !themeIcon) return;
    
    // Check saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme, themeIcon);
    } else if (prefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark', themeIcon);
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme, themeIcon);
        
        // Dispatch custom event for other components
        document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: newTheme } }));
    });
}

function updateThemeIcon(theme, icon) {
    if (!icon) return;
    
    if (theme === 'light') {
        icon.className = 'fas fa-sun';
        icon.style.color = '#f59e0b';
    } else {
        icon.className = 'fas fa-moon';
        icon.style.color = '#6366f1';
    }
}

// ===== NAVIGATION =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Highlight active nav link on scroll
    function highlightNavLink() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    // Update active link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Close mobile menu if open
                    const mobileMenu = document.getElementById('mobileMenu');
                    if (mobileMenu?.classList.contains('active')) {
                        mobileMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                    
                    // Smooth scroll
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove background on scroll
        if (scrollTop > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.boxShadow = 'none';
        }
        
        // Hide/show navbar on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        highlightNavLink();
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    
    if (!menuToggle || !mobileMenu) return;
    
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Toggle body overflow
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        
        // Animate hamburger to X
        const bars = menuToggle.querySelectorAll('.bar');
        if (mobileMenu.classList.contains('active')) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
    
    // Close menu when clicking links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset hamburger
            const bars = menuToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
            
            // Reset hamburger
            const bars = menuToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;
    
    const phrases = [
        'scalable web applications',
        'modern user interfaces',
        'responsive designs',
        'clean backend systems',
        'exceptional experiences'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isEnd = false;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Delete character
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Type character
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        // Determine typing speed
        let typeSpeed = isDeleting ? 50 : 100;
        
        // If word is complete
        if (!isDeleting && charIndex === currentPhrase.length) {
            isEnd = true;
            typeSpeed = 1500; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex++;
            if (phraseIndex === phrases.length) {
                phraseIndex = 0;
            }
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Start typing animation after a delay
    setTimeout(type, 1000);
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    // Custom smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (!fadeElements.length) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Add fade-in class to elements that need it
    document.querySelectorAll('.skill-category, .project-card, .timeline-item, .cert-card').forEach((el, index) => {
        el.classList.add('fade-in', `delay-${(index % 5) + 1}`);
    });
}

// ===== SKILL ANIMATIONS =====
function initSkillAnimations() {
    const skillItems = document.querySelectorAll('.skill-item[data-skill]');
    
    if (!skillItems.length) return;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillPercent = entry.target.getAttribute('data-skill');
                const progressBar = entry.target.querySelector('.skill-progress');
                
                if (progressBar) {
                    progressBar.style.width = `${skillPercent}%`;
                    
                    // Animate counter
                    const percentElement = entry.target.querySelector('.skill-percent');
                    if (percentElement) {
                        animateCounter(percentElement, 0, skillPercent, 1500);
                    }
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillItems.forEach(item => {
        observer.observe(item);
    });
}

function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = `${value}%`;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ===== CURRENT YEAR =====
function initCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===== PROJECT MODALS =====
function initProjectModals() {
    const demoButtons = document.querySelectorAll('.btn-demo');
    
    demoButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = button.getAttribute('data-project');
            showProjectModal(projectId);
        });
    });
    
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'modal-container';
    modalContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    modalContainer.innerHTML = `
        <div class="modal-content" style="
            background: var(--bg-secondary);
            border-radius: var(--border-radius-lg);
            padding: var(--space-xl);
            max-width: 800px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        ">
            <button class="modal-close" style="
                position: absolute;
                top: var(--space-md);
                right: var(--space-md);
                background: transparent;
                border: none;
                color: var(--text-primary);
                font-size: 1.5rem;
                cursor: pointer;
                z-index: 10;
            ">×</button>
            <div class="modal-body"></div>
        </div>
    `;
    
    document.body.appendChild(modalContainer);
    
    // Close modal functionality
    const closeBtn = modalContainer.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        hideModal(modalContainer);
    });
    
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            hideModal(modalContainer);
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalContainer.style.display === 'flex') {
            hideModal(modalContainer);
        }
    });
}

function showProjectModal(projectId) {
    const modalContainer = document.querySelector('.modal-container');
    const modalBody = modalContainer.querySelector('.modal-body');
    
    let content = '';
    
    if (projectId === 'yumlytic') {
        content = `
            <h3 style="margin-bottom: var(--space-md);">Yumlytic – Recipe Discovery Platform</h3>
            <p style="margin-bottom: var(--space-lg); color: var(--text-secondary);">
                A full-stack recipe discovery and saving platform with personalized user experience.
            </p>
            
            <div style="margin-bottom: var(--space-lg);">
                <h4 style="margin-bottom: var(--space-sm);">Features:</h4>
                <ul style="margin-left: var(--space-md); color: var(--text-secondary);">
                    <li>Search recipes by ingredients</li>
                    <li>User authentication with JWT</li>
                    <li>Save favorite recipes</li>
                    <li>Responsive and modern UI</li>
                    <li>RESTful API architecture</li>
                </ul>
            </div>
            
            <div style="margin-bottom: var(--space-lg);">
                <h4 style="margin-bottom: var(--space-sm);">Tech Stack:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: var(--space-xs);">
                    <span class="tech-tag">React</span>
                    <span class="tech-tag">Node.js</span>
                    <span class="tech-tag">Express</span>
                    <span class="tech-tag">MongoDB</span>
                    <span class="tech-tag">JWT</span>
                    <span class="tech-tag">CSS3</span>
                </div>
            </div>
            
            <div style="display: flex; gap: var(--space-md);">
                <a href="https://github.com/ramdas-5/Yumlytic" 
                   class="btn btn-primary" 
                   target="_blank" 
                   style="text-decoration: none;">
                    <i class="fab fa-github"></i> View Source Code
                </a>
                <button class="btn btn-secondary modal-close">
                    Close
                </button>
            </div>
        `;
    } else if (projectId === 'fileserver') {
        content = `
            <h3 style="margin-bottom: var(--space-md);">File Server – Management System</h3>
            <p style="margin-bottom: var(--space-lg); color: var(--text-secondary);">
                A Java-based file management system with REST APIs for secure file handling.
            </p>
            
            <div style="margin-bottom: var(--space-lg);">
                <h4 style="margin-bottom: var(--space-sm);">Features:</h4>
                <ul style="margin-left: var(--space-md); color: var(--text-secondary);">
                    <li>Upload, view, and download files</li>
                    <li>Secure file handling with validation</li>
                    <li>Organized project architecture</li>
                    <li>Error handling and logging</li>
                    <li>File metadata management</li>
                </ul>
            </div>
            
            <div style="margin-bottom: var(--space-lg);">
                <h4 style="margin-bottom: var(--space-sm);">Tech Stack:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: var(--space-xs);">
                    <span class="tech-tag">Java</span>
                    <span class="tech-tag">Spring Boot</span>
                    <span class="tech-tag">REST API</span>
                    <span class="tech-tag">File Handling</span>
                    <span class="tech-tag">Security</span>
                </div>
            </div>
            
            <div style="display: flex; gap: var(--space-md);">
                <a href="https://github.com/ramdas-5/File-Server" 
                   class="btn btn-primary" 
                   target="_blank" 
                   style="text-decoration: none;">
                    <i class="fab fa-github"></i> View Source Code
                </a>
                <button class="btn btn-secondary modal-close">
                    Close
                </button>
            </div>
        `;
    }
    
    modalBody.innerHTML = content;
    
    // Show modal with animation
    modalContainer.style.display = 'flex';
    setTimeout(() => {
        modalContainer.style.opacity = '1';
        modalContainer.querySelector('.modal-content').style.transform = 'translateY(0)';
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function hideModal(modalContainer) {
    modalContainer.style.opacity = '0';
    modalContainer.querySelector('.modal-content').style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        modalContainer.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// ===== RESUME DOWNLOAD =====
function initResumeDownload() {
    const resumeButtons = document.querySelectorAll('.btn-resume');
    
    resumeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Show temporary message (replace with actual resume download)
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing Resume...';
            button.disabled = true;
            
            setTimeout(() => {
                // In a real implementation, this would download the resume file
                alert('Resume download functionality would be implemented here. For now, please contact me directly for my resume.');
                button.innerHTML = originalText;
                button.disabled = false;
            }, 1000);
        });
    });
}

// ===== SOCIAL SHARE =====
function initSocialShare() {
    // Implement social sharing if needed
    console.log('Social share initialized');
}

// ===== PERFORMANCE MONITORING =====
function initPerformanceMonitoring() {
    // Log page load performance
    window.addEventListener('load', () => {
        if (window.performance) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            const domReadyTime = perfData.domComplete - perfData.domLoading;
            
            console.log(`Page Load Time: ${pageLoadTime}ms`);
            console.log(`DOM Ready Time: ${domReadyTime}ms`);
            
            // Log to analytics in production
            if (process.env.NODE_ENV === 'production') {
                // Add analytics tracking here
            }
        }
    });
    
    // Monitor errors
    window.addEventListener('error', (e) => {
        console.error('Uncaught error:', e.error);
        // Send to error tracking service in production
    });
    
    // Monitor unhandled promise rejections
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
        // Send to error tracking service in production
    });
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

function throttle(func, limit = 100) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for use in other modules (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        debounce,
        throttle
    };
}