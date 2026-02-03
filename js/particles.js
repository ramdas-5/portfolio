/**
 * Particle System for Background Effects
 */

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.particleCount = 50;
        this.mouse = { x: 0, y: 0, radius: 100 };
        this.animationId = null;
        this.canvas = null;
        this.ctx = null;
        this.init();
    }
    
    init() {
        this.createCanvas();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }
    
    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'particle-canvas';
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            pointer-events: none;
        `;
        
        const container = document.querySelector('.particles-container') || document.body;
        container.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                color: this.getRandomColor(),
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }
    
    getRandomColor() {
        const colors = [
            'rgba(99, 102, 241, 0.8)',    // Indigo
            'rgba(139, 92, 246, 0.8)',    // Purple
            'rgba(59, 130, 246, 0.8)',    // Blue
            'rgba(236, 72, 153, 0.8)',    // Pink
            'rgba(34, 197, 94, 0.8)'      // Green
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    bindEvents() {
        window.addEventListener('resize', () => {
            this.resizeCanvas();
        });
        
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });
        
        window.addEventListener('touchmove', (e) => {
            this.mouse.x = e.touches[0].clientX;
            this.mouse.y = e.touches[0].clientY;
        }, { passive: true });
        
        // Mouse leave
        window.addEventListener('mouseleave', () => {
            this.mouse.x = undefined;
            this.mouse.y = undefined;
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            this.updateParticle(particle);
            this.drawParticle(particle);
        });
        
        // Draw connections
        this.drawConnections();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    updateParticle(particle) {
        // Move particle
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Bounce off walls
        if (particle.x > this.canvas.width || particle.x < 0) {
            particle.speedX = -particle.speedX;
        }
        
        if (particle.y > this.canvas.height || particle.y < 0) {
            particle.speedY = -particle.speedY;
        }
        
        // Mouse interaction
        if (this.mouse.x && this.mouse.y) {
            const dx = this.mouse.x - particle.x;
            const dy = this.mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < this.mouse.radius) {
                // Push particle away from mouse
                const force = (this.mouse.radius - distance) / this.mouse.radius;
                const angle = Math.atan2(dy, dx);
                
                particle.x -= Math.cos(angle) * force * 5;
                particle.y -= Math.sin(angle) * force * 5;
                
                // Increase opacity near mouse
                particle.opacity = Math.min(particle.opacity + 0.02, 0.8);
            } else {
                // Gradually return to normal opacity
                particle.opacity = Math.max(particle.opacity - 0.01, 0.1);
            }
        }
        
        // Keep particle in bounds
        particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
    }
    
    drawParticle(particle) {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        // Create gradient fill
        const gradient = this.ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 2
        );
        
        gradient.addColorStop(0, particle.color.replace('0.8', particle.opacity));
        gradient.addColorStop(1, particle.color.replace('0.8', '0'));
        
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
        
        // Add glow effect
        this.ctx.shadowColor = particle.color;
        this.ctx.shadowBlur = 15;
        this.ctx.shadowOffsetX = 0;
        this.ctx.shadowOffsetY = 0;
        
        this.ctx.fill();
        
        // Reset shadow
        this.ctx.shadowColor = 'transparent';
        this.ctx.shadowBlur = 0;
    }
    
    drawConnections() {
        const maxDistance = 150;
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    // Calculate opacity based on distance
                    const opacity = 1 - (distance / maxDistance);
                    
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.2})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    // Add more particles temporarily
    burstParticles(x, y, count = 20) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3 + 1;
            
            this.particles.push({
                x,
                y,
                size: Math.random() * 1.5 + 0.5,
                speedX: Math.cos(angle) * speed,
                speedY: Math.sin(angle) * speed,
                color: this.getRandomColor(),
                opacity: 0.8,
                life: 60 // Frames to live
            });
        }
    }
    
    // Clean up old particles
    cleanup() {
        this.particles = this.particles.filter(p => !p.life || p.life-- > 0);
    }
    
    // Public method to update particle count
    setParticleCount(count) {
        this.particleCount = count;
        this.createParticles();
    }
    
    // Destroy and clean up
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
        
        window.removeEventListener('resize', this.resizeCanvas);
        window.removeEventListener('mousemove', this.handleMouseMove);
        window.removeEventListener('touchmove', this.handleTouchMove);
    }
}

// Initialize particle system
let particleSystem = null;

document.addEventListener('DOMContentLoaded', () => {
    particleSystem = new ParticleSystem();
    
    // Add click burst effect
    document.addEventListener('click', (e) => {
        if (particleSystem) {
            particleSystem.burstParticles(e.clientX, e.clientY, 10);
        }
    });
    
    // Add keyboard shortcuts for debugging
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            if (particleSystem) {
                const count = parseInt(prompt('Enter particle count (10-500):', '100'));
                if (!isNaN(count) && count >= 10 && count <= 500) {
                    particleSystem.setParticleCount(count);
                }
            }
        }
    });
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticleSystem;
}

// Alternative: Use particles.js library if available
function initParticlesJS() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ["#6366f1", "#8b5cf6", "#10b981"]
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0,
                        color: "#000000"
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#6366f1",
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "repulse"
                    },
                    onclick: {
                        enable: true,
                        mode: "push"
                    },
                    resize: true
                },
                modes: {
                    repulse: {
                        distance: 100,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Initialize particles.js if library is loaded
if (typeof particlesJS !== 'undefined') {
    initParticlesJS();
}