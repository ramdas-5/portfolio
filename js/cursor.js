/**
 * Custom Cursor System
 */

class CustomCursor {
    constructor() {
        this.cursor = null;
        this.follower = null;
        this.posX = 0;
        this.posY = 0;
        this.mouseX = 0;
        this.mouseY = 0;
        this.speed = 0.2;
        this.isMobile = false;
        this.init();
    }
    
    init() {
        // Check if device is mobile/touch
        this.isMobile = this.checkIfMobile();
        
        if (this.isMobile) {
            this.destroy();
            return;
        }
        
        this.createCursor();
        this.bindEvents();
        this.animate();
    }
    
    checkIfMobile() {
        return 'ontouchstart' in window || 
               navigator.maxTouchPoints > 0 || 
               navigator.msMaxTouchPoints > 0;
    }
    
    createCursor() {
        // Remove existing cursor if any
        this.destroy();
        
        // Create cursor dot
        this.cursor = document.createElement('div');
        this.cursor.className = 'cursor';
        
        // Create cursor follower
        this.follower = document.createElement('div');
        this.follower.className = 'cursor-follower';
        
        // Add to DOM
        document.body.appendChild(this.cursor);
        document.body.appendChild(this.follower);
        
        // Hide default cursor
        document.body.style.cursor = 'none';
        
        // Add CSS for cursor states
        this.addCursorStyles();
    }
    
    addCursorStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .cursor {
                position: fixed;
                width: 8px;
                height: 8px;
                background: #6366f1;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
                transition: width 0.2s, height 0.2s, background 0.2s;
                mix-blend-mode: difference;
            }
            
            .cursor-follower {
                position: fixed;
                width: 40px;
                height: 40px;
                border: 1px solid #6366f1;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                transform: translate(-50%, -50%);
                transition: all 0.3s ease-out;
                mix-blend-mode: difference;
            }
            
            .cursor.hover {
                width: 0;
                height: 0;
                background: transparent;
            }
            
            .cursor.click {
                width: 20px;
                height: 20px;
                background: rgba(99, 102, 241, 0.5);
            }
            
            .cursor-follower.hover {
                width: 60px;
                height: 60px;
                background: rgba(99, 102, 241, 0.1);
                border-color: #8b5cf6;
            }
            
            .cursor-follower.click {
                width: 30px;
                height: 30px;
                border-color: #ef4444;
                background: rgba(239, 68, 68, 0.1);
            }
            
            .cursor-follower.hidden {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            
            /* Disable cursor on mobile */
            @media (hover: none) and (pointer: coarse) {
                .cursor, .cursor-follower {
                    display: none;
                }
                body {
                    cursor: default;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    bindEvents() {
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Mouse down
        document.addEventListener('mousedown', () => {
            this.cursor.classList.add('click');
            this.follower.classList.add('click');
        });
        
        // Mouse up
        document.addEventListener('mouseup', () => {
            this.cursor.classList.remove('click');
            this.follower.classList.remove('click');
        });
        
        // Hover effects
        const hoverElements = document.querySelectorAll(
            'a, button, .btn, .project-link, .social-link, .nav-link, input, textarea'
        );
        
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.follower.classList.add('hover');
            });
            
            element.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.follower.classList.remove('hover');
            });
        });
        
        // Click effects
        document.addEventListener('click', (e) => {
            this.createRipple(e.clientX, e.clientY);
        });
        
        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            this.follower.classList.add('hidden');
        });
        
        document.addEventListener('mouseenter', () => {
            this.follower.classList.remove('hidden');
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            // Reset position on resize
            this.mouseX = window.innerWidth / 2;
            this.mouseY = window.innerHeight / 2;
        });
    }
    
    animate() {
        // Calculate new position with easing
        const dx = this.mouseX - this.posX;
        const dy = this.mouseY - this.posY;
        
        this.posX += dx * this.speed;
        this.posY += dy * this.speed;
        
        // Update cursor positions
        if (this.cursor && this.follower) {
            this.cursor.style.left = this.mouseX + 'px';
            this.cursor.style.top = this.mouseY + 'px';
            
            this.follower.style.left = this.posX + 'px';
            this.follower.style.top = this.posY + 'px';
        }
        
        // Continue animation
        requestAnimationFrame(() => this.animate());
    }
    
    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'cursor-ripple';
        
        ripple.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #6366f1;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9997;
            left: ${x}px;
            top: ${y}px;
            transform: translate(-50%, -50%) scale(0);
            animation: rippleEffect 0.6s ease-out;
            mix-blend-mode: difference;
        `;
        
        document.body.appendChild(ripple);
        
        // Add ripple animation CSS if not already present
        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes rippleEffect {
                    to {
                        transform: translate(-50%, -50%) scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    updateSpeed(newSpeed) {
        this.speed = Math.max(0.05, Math.min(1, newSpeed));
    }
    
    updateColors(dotColor, ringColor) {
        if (this.cursor && this.follower) {
            this.cursor.style.background = dotColor;
            this.follower.style.borderColor = ringColor;
        }
    }
    
    destroy() {
        // Remove cursor elements
        if (this.cursor && this.cursor.parentNode) {
            this.cursor.parentNode.removeChild(this.cursor);
        }
        
        if (this.follower && this.follower.parentNode) {
            this.follower.parentNode.removeChild(this.follower);
        }
        
        // Restore default cursor
        document.body.style.cursor = '';
        
        // Remove all event listeners
        document.removeEventListener('mousemove', this.handleMouseMove);
        document.removeEventListener('mousedown', this.handleMouseDown);
        document.removeEventListener('mouseup', this.handleMouseUp);
        document.removeEventListener('mouseleave', this.handleMouseLeave);
        document.removeEventListener('mouseenter', this.handleMouseEnter);
        
        // Remove hover effects from elements
        const hoverElements = document.querySelectorAll(
            'a, button, .btn, .project-link, .social-link, .nav-link'
        );
        
        hoverElements.forEach(element => {
            element.removeEventListener('mouseenter', this.handleHoverEnter);
            element.removeEventListener('mouseleave', this.handleHoverLeave);
        });
    }
    
    // Public method to toggle cursor on/off
    toggle(enable) {
        if (enable && !this.isMobile) {
            this.init();
        } else {
            this.destroy();
        }
    }
}

// Initialize custom cursor
let customCursor = null;

document.addEventListener('DOMContentLoaded', () => {
    // Check user preference for cursor
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursorPreference = localStorage.getItem('cursor-enabled');
    
    if (!prefersReducedMotion && cursorPreference !== 'false') {
        customCursor = new CustomCursor();
    }
    
    // Add toggle button for cursor (optional)
    addCursorToggle();
});

function addCursorToggle() {
    // Create toggle button in settings (optional)
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'cursor-toggle';
    toggleBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 40px;
        height: 40px;
        background: var(--bg-glass);
        backdrop-filter: blur(10px);
        border: 1px solid var(--border-color);
        border-radius: 50%;
        cursor: pointer;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-primary);
        font-size: 1.2rem;
        transition: all 0.3s ease;
    `;
    
    toggleBtn.innerHTML = '<i class="fas fa-mouse-pointer"></i>';
    document.body.appendChild(toggleBtn);
    
    toggleBtn.addEventListener('click', () => {
        const isEnabled = localStorage.getItem('cursor-enabled') !== 'false';
        const newState = !isEnabled;
        
        localStorage.setItem('cursor-enabled', newState);
        
        if (newState) {
            customCursor = new CustomCursor();
            toggleBtn.innerHTML = '<i class="fas fa-mouse-pointer"></i>';
            toggleBtn.style.color = '#6366f1';
        } else {
            if (customCursor) {
                customCursor.destroy();
                customCursor = null;
            }
            toggleBtn.innerHTML = '<i class="fas fa-ban"></i>';
            toggleBtn.style.color = '#ef4444';
        }
    });
    
    // Update button state based on preference
    if (localStorage.getItem('cursor-enabled') === 'false') {
        toggleBtn.innerHTML = '<i class="fas fa-ban"></i>';
        toggleBtn.style.color = '#ef4444';
    }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CustomCursor;
}