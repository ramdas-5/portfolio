/**
 * Contact Form Handling
 * Handles form submission, validation, and interaction with backend API
 */

class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = this.form?.querySelector('.btn-submit');
        this.formMessage = document.getElementById('formMessage');
        this.apiUrl = this.getApiUrl();
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.setupValidation();
        this.bindEvents();
        this.setupInputEffects();
    }
    
    getApiUrl() {
    // Determine API URL based on environment
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return 'http://localhost:5000/api/contact';
    } else {
        // Production URL - Update this with your actual backend URL
        return 'https://your-backend-url.onrender.com/api/contact';
    }
    }
    
    setupValidation() {
        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }
    
    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Add input focus effects
        const formGroups = this.form.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            const label = group.querySelector('label');
            
            input.addEventListener('focus', () => {
                group.classList.add('focused');
                label.style.color = '#6366f1';
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    group.classList.remove('focused');
                }
                label.style.color = '';
            });
            
            // Auto-focus label when input has value
            if (input.value) {
                group.classList.add('focused');
            }
        });
    }
    
    setupInputEffects() {
        // Add character counter for message
        const messageInput = this.form.querySelector('#message');
        if (messageInput) {
            const counter = document.createElement('div');
            counter.className = 'char-counter';
            counter.style.cssText = `
                font-size: 0.75rem;
                color: var(--text-tertiary);
                text-align: right;
                margin-top: 0.25rem;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            counter.textContent = '0/5000';
            
            messageInput.parentNode.appendChild(counter);
            
            messageInput.addEventListener('input', () => {
                const count = messageInput.value.length;
                counter.textContent = `${count}/5000`;
                counter.style.opacity = count > 0 ? '1' : '0';
                
                // Change color when approaching limit
                if (count > 4500) {
                    counter.style.color = '#ef4444';
                } else if (count > 4000) {
                    counter.style.color = '#f59e0b';
                } else {
                    counter.style.color = 'var(--text-tertiary)';
                }
            });
        }
        
        // Add floating label animation
        const labels = this.form.querySelectorAll('label');
        labels.forEach(label => {
            label.style.transition = 'all 0.3s ease';
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        switch (field.id) {
            case 'name':
                if (!value) {
                    errorMessage = 'Name is required';
                    isValid = false;
                } else if (value.length < 2) {
                    errorMessage = 'Name must be at least 2 characters';
                    isValid = false;
                } else if (!/^[a-zA-Z\s]*$/.test(value)) {
                    errorMessage = 'Name can only contain letters and spaces';
                    isValid = false;
                }
                break;
                
            case 'email':
                if (!value) {
                    errorMessage = 'Email is required';
                    isValid = false;
                } else if (!this.isValidEmail(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;
                
            case 'subject':
                if (!value) {
                    errorMessage = 'Subject is required';
                    isValid = false;
                } else if (value.length < 5) {
                    errorMessage = 'Subject must be at least 5 characters';
                    isValid = false;
                }
                break;
                
            case 'message':
                if (!value) {
                    errorMessage = 'Message is required';
                    isValid = false;
                } else if (value.length < 10) {
                    errorMessage = 'Message must be at least 10 characters';
                    isValid = false;
                } else if (value.length > 5000) {
                    errorMessage = 'Message cannot exceed 5000 characters';
                    isValid = false;
                }
                break;
        }
        
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    }
    
    isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    
    showFieldError(field, message) {
        this.clearFieldError(field);
        
        field.classList.add('error');
        field.style.borderBottomColor = '#ef4444';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.cssText = `
            color: #ef4444;
            font-size: 0.75rem;
            margin-top: 0.25rem;
            animation: slideDown 0.3s ease;
        `;
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
        
        // Add animation CSS if not present
        if (!document.querySelector('#slideDown-animation')) {
            const style = document.createElement('style');
            style.id = 'slideDown-animation';
            style.textContent = `
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    clearFieldError(field) {
        field.classList.remove('error');
        field.style.borderBottomColor = '';
        
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
    
    validateForm() {
        let isValid = true;
        const fields = this.form.querySelectorAll('input, textarea');
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate form
        if (!this.validateForm()) {
            this.showMessage('Please fix the errors in the form.', 'error');
            return;
        }
        
        // Get form data
        const formData = {
            name: this.form.querySelector('#name').value.trim(),
            email: this.form.querySelector('#email').value.trim(),
            subject: this.form.querySelector('#subject').value.trim(),
            message: this.form.querySelector('#message').value.trim()
        };
        
        // Show loading state
        this.setLoading(true);
        
        try {
            // Send to backend
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const data = await response.json();
            
            if (response.ok) {
                // Success
                this.showMessage(data.message || 'Message sent successfully!', 'success');
                this.form.reset();
                
                // Reset form labels
                this.form.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('focused');
                });
                
                // Reset character counter
                const counter = this.form.querySelector('.char-counter');
                if (counter) {
                    counter.style.opacity = '0';
                }
                
                // Show success animation
                this.showSuccessAnimation();
                
            } else {
                // API error
                const errorMsg = data.message || 'Failed to send message. Please try again.';
                this.showMessage(errorMsg, 'error');
                
                // Show field errors if any
                if (data.errors) {
                    data.errors.forEach(error => {
                        const field = this.form.querySelector(`#${error.field}`);
                        if (field) {
                            this.showFieldError(field, error.message);
                        }
                    });
                }
            }
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showMessage('Network error. Please check your connection and try again.', 'error');
            
        } finally {
            this.setLoading(false);
        }
    }
    
    setLoading(isLoading) {
        if (!this.submitBtn) return;
        
        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoader = this.submitBtn.querySelector('.btn-loader');
        const btnIcon = this.submitBtn.querySelector('.fa-paper-plane');
        
        if (isLoading) {
            this.submitBtn.disabled = true;
            btnText.style.opacity = '0';
            btnLoader.style.display = 'block';
            btnIcon.style.opacity = '0';
            
            // Add loading animation
            this.submitBtn.style.cursor = 'wait';
            
        } else {
            this.submitBtn.disabled = false;
            btnText.style.opacity = '1';
            btnLoader.style.display = 'none';
            btnIcon.style.opacity = '1';
            this.submitBtn.style.cursor = 'pointer';
        }
    }
    
    showMessage(message, type) {
        if (!this.formMessage) return;
        
        this.formMessage.textContent = message;
        this.formMessage.className = `form-message ${type}`;
        
        // Auto-hide success messages
        if (type === 'success') {
            setTimeout(() => {
                this.formMessage.style.opacity = '0';
                setTimeout(() => {
                    this.formMessage.className = 'form-message';
                    this.formMessage.style.opacity = '1';
                }, 300);
            }, 5000);
        }
        
        // Scroll to message
        this.formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    showSuccessAnimation() {
        // Create confetti animation
        const confettiContainer = document.createElement('div');
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(confettiContainer);
        
        // Create confetti particles
        const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -20px;
                left: ${Math.random() * 100}%;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                opacity: 0.8;
                animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            `;
            
            confettiContainer.appendChild(confetti);
            
            // Add individual animation
            confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
            confetti.style.setProperty('--rotate', `${Math.random() * 360}deg`);
            confetti.style.setProperty('--x-end', `${Math.random() * 100 - 50}vw`);
        }
        
        // Add confetti animation CSS
        if (!document.querySelector('#confetti-animation')) {
            const style = document.createElement('style');
            style.id = 'confetti-animation';
            style.textContent = `
                @keyframes confettiFall {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(100vh) translateX(var(--x-end)) rotate(var(--rotate));
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confettiContainer.parentNode) {
                confettiContainer.parentNode.removeChild(confettiContainer);
            }
        }, 3000);
    }
    
    // Public method to reset form
    reset() {
        if (this.form) {
            this.form.reset();
            this.form.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('focused');
            });
            this.showMessage('', '');
        }
    }
    
    // Public method to populate form (for debugging)
    populateTestData() {
        if (this.form) {
            this.form.querySelector('#name').value = 'Test User';
            this.form.querySelector('#email').value = 'test@example.com';
            this.form.querySelector('#subject').value = 'Test Message';
            this.form.querySelector('#message').value = 'This is a test message from the contact form.';
            
            // Trigger focus on labels
            this.form.querySelectorAll('.form-group').forEach(group => {
                const input = group.querySelector('input, textarea');
                if (input.value) {
                    group.classList.add('focused');
                }
            });
        }
    }
}

// Initialize contact form
let contactForm = null;

document.addEventListener('DOMContentLoaded', () => {
    contactForm = new ContactForm();
    
    // Add keyboard shortcuts for debugging
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 't') {
                e.preventDefault();
                if (contactForm) {
                    contactForm.populateTestData();
                }
            }
        });
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContactForm;
}