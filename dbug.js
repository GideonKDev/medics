// E-Health Clinic - Debug Version
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - starting initialization');

    // ========== MODAL ELEMENTS ==========
    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.querySelector('.close');
    const appointmentForm = document.getElementById('appointmentForm');
    const bookButtons = document.querySelectorAll('.btn, .book-appointment-btn');
    
    console.log('Elements found:', {
        modal: modal,
        closeBtn: closeBtn,
        appointmentForm: appointmentForm,
        bookButtons: bookButtons.length
    });

    // ========== SERVICE MODAL ELEMENTS ==========
    const serviceModal = document.getElementById('serviceModal');
    const serviceCloseBtn = document.querySelector('.service-close');
    const serviceModalTitle = document.getElementById('serviceModalTitle');
    const serviceModalContent = document.getElementById('serviceModalContent');
    
    const contactForm = document.getElementById('contactForm');
    
    // ========== MOBILE MENU ==========
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // ========== GLOBAL VARIABLES ==========
    let currentServiceKey = '';

    // ========== SERVICE DATA ==========
    const serviceDetails = {
        'general': {
            title: 'General Consultation',
            icon: 'fas fa-user-md',
            description: 'Comprehensive medical consultations for common health concerns, chronic condition management, and preventive care.',
            features: [
                'Virtual consultations with licensed physicians',
                'Prescription refills and management',
                'Chronic disease management',
                'Acute illness diagnosis and treatment',
                'Preventive health screenings and advice',
                'Referrals to specialists when needed',
                'Follow-up care and monitoring'
            ],
            process: [
                { step: '1', title: 'Schedule', description: 'Book your appointment online' },
                { step: '2', title: 'Consult', description: 'Video call with our doctor' },
                { step: '3', title: 'Treatment', description: 'Receive diagnosis and prescription' },
                { step: '4', title: 'Follow-up', description: 'Schedule follow-up if needed' }
            ],
            duration: '30-45 minutes',
            price: 'Starting at $75',
            appointmentValue: 'general'
        }
        // ... include other services if needed
    };

    // ========== INITIALIZATION ==========
    initializeApp();

    function initializeApp() {
        console.log('Initializing app...');
        setupAppointmentModal();
        setupServiceModal();
        setupContactForm();
        setupMobileMenu();
        setupSmoothScrolling();
        setupDateRestrictions();
        console.log('App initialization complete');
    }

    // ========== APPOINTMENT MODAL ==========
    function setupAppointmentModal() {
        console.log('Setting up appointment modal...');
        
        if (!modal) {
            console.error('Appointment modal not found!');
            return;
        }
        if (!closeBtn) {
            console.error('Close button not found!');
            return;
        }
        if (!appointmentForm) {
            console.error('Appointment form not found!');
            return;
        }

        console.log('All appointment modal elements found');

        // Book appointment buttons
        bookButtons.forEach((button, index) => {
            console.log(`Setting up book button ${index}:`, button);
            button.addEventListener('click', function(e) {
                console.log('Book button clicked:', this);
                if (this.getAttribute('href') === '#' || this.textContent.toLowerCase().includes('book')) {
                    e.preventDefault();
                    console.log('Opening modal...');
                    openModal();
                }
            });
        });

        // Close modal events
        closeBtn.addEventListener('click', function() {
            console.log('Close button clicked');
            closeModal();
        });
        
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                console.log('Modal background clicked');
                closeModal();
            }
        });

        // Form submission
        appointmentForm.addEventListener('submit', function(e) {
            console.log('Form submit event triggered');
            e.preventDefault();
            handleAppointmentSubmission(this);
        });

        console.log('Appointment modal setup complete');
    }

    function handleAppointmentSubmission(form) {
        console.log('Handling appointment submission...');
        
        const submitBtn = form.querySelector('.btn-submit');
        if (!submitBtn) {
            console.error('Submit button not found in form!');
            return;
        }

        const originalText = submitBtn.textContent;
        console.log('Original button text:', originalText);

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Booking...';
        submitBtn.style.opacity = '0.7';
        console.log('Button state updated to loading');

        // Get form data
        const formData = new FormData(form);
        console.log('Form data collected');

        // Log form data for debugging
        for (let [key, value] of formData.entries()) {
            console.log(`Form field: ${key} = ${value}`);
        }
        
        console.log('Sending to Formspree:', form.action);
        
        // Send to Formspree
        fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            console.log('Formspree response status:', response.status);
            console.log('Formspree response ok:', response.ok);
            
            if (response.ok) {
                console.log('Form submission successful');
                // Show success message
                showNotification('🎉 Appointment booked successfully! We have received your booking request and will contact you shortly to confirm your appointment. Thank you for choosing E-Health Clinic!', 'success');
                
                // Reset form and close modal
                form.reset();
                closeModal();
            } else {
                console.log('Form submission failed with status:', response.status);
                throw new Error('Form submission failed with status: ' + response.status);
            }
        })
        .catch(error => {
            console.error('Form submission error:', error);
            showNotification('❌ Sorry, there was an error booking your appointment. Please try again or contact us directly at +254725 410 025.', 'error');
        })
        .finally(() => {
            console.log('Form submission process completed');
            // Remove loading state
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.opacity = '1';
            console.log('Button state restored');
        });
    }

    // ========== SIMPLIFIED NOTIFICATION SYSTEM ==========
    function showNotification(message, type = 'success') {
        console.log('Showing notification:', type, message);
        
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        });

        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; padding: 10px;">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add basic styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 14px;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        console.log('Notification added to DOM');

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
                console.log('Notification removed');
            }
        }, 5000);
    }

    // ========== BASIC MODAL FUNCTIONS ==========
    function openModal() {
        console.log('Opening modal...');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            console.log('Modal opened successfully');
        } else {
            console.error('Modal element not found when trying to open');
        }
    }

    function closeModal() {
        console.log('Closing modal...');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            console.log('Modal closed successfully');
        }
    }

    // ========== OTHER FUNCTIONS (simplified) ==========
    function setupServiceModal() {
        // Basic service modal setup
        if (serviceModal && serviceCloseBtn) {
            serviceCloseBtn.addEventListener('click', closeServiceModal);
        }
    }

    function closeServiceModal() {
        if (serviceModal) {
            serviceModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    function setupContactForm() {
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('Contact form submitted');
                showNotification('✅ We have received your message!', 'success');
                this.reset();
            });
        }
    }

    function setupMobileMenu() {
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
            });
        }
    }

    function setupSmoothScrolling() {
        // Basic smooth scrolling
    }

    function setupDateRestrictions() {
        const dateInput = document.getElementById('appointmentDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }

    // ========== GLOBAL FUNCTIONS ==========
    window.openServiceModal = function(serviceKey) {
        console.log('Opening service modal for:', serviceKey);
        showNotification('Service modal would open for: ' + serviceKey, 'success');
    };
    
    window.openModal = openModal;
    window.closeModal = closeModal;

    console.log('JavaScript initialization complete - all functions are ready');
});