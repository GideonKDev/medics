// E-Health Clinic - Complete & Perfect JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 E-Health Clinic Website Initialized');

    // ========== MODAL ELEMENTS ==========
    const appointmentModal = document.getElementById('appointmentModal');
    const appointmentCloseBtn = document.querySelector('.close');
    const appointmentForm = document.getElementById('appointmentForm');
    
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
            description: 'Comprehensive medical consultations for common health concerns, chronic condition management, and preventive care. Our board-certified physicians provide personalized attention to address your healthcare needs.',
            features: [
                'Virtual consultations with licensed physicians',
                'Prescription refills and management',
                'Chronic disease management (diabetes, hypertension, etc.)',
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
        },
        'maternal': {
            title: 'Maternal & Child Health',
            icon: 'fas fa-baby',
            description: 'Specialized care for expecting mothers, newborns, and children including prenatal care, postnatal support, growth monitoring, and vaccination guidance.',
            features: [
                'Prenatal and postnatal consultations',
                'Newborn care and feeding guidance',
                'Child growth and development monitoring',
                'Vaccination schedules and administration',
                'Parenting education and support',
                'Lactation consulting',
                'Pediatric nutrition counseling'
            ],
            process: [
                { step: '1', title: 'Assessment', description: 'Initial health assessment' },
                { step: '2', title: 'Planning', description: 'Personalized care plan' },
                { step: '3', title: 'Monitoring', description: 'Regular check-ups' },
                { step: '4', title: 'Support', description: 'Ongoing guidance' }
            ],
            duration: '45-60 minutes',
            price: 'Starting at $90',
            appointmentValue: 'maternal'
        },
        'family': {
            title: 'Family Planning Services',
            icon: 'fas fa-heartbeat',
            description: 'Confidential counseling and medical services for reproductive health and family planning needs. We provide comprehensive care in a supportive, non-judgmental environment.',
            features: [
                'Birth control counseling and prescriptions',
                'Fertility awareness education',
                'Preconception counseling',
                'Reproductive health screenings',
                'STI testing and treatment',
                'Menopause management',
                'Confidential and private consultations'
            ],
            process: [
                { step: '1', title: 'Consultation', description: 'Discuss your needs and goals' },
                { step: '2', title: 'Education', description: 'Learn about options available' },
                { step: '3', title: 'Implementation', description: 'Choose and start your plan' },
                { step: '4', title: 'Review', description: 'Regular follow-up appointments' }
            ],
            duration: '45 minutes',
            price: 'Starting at $65',
            appointmentValue: 'family'
        },
        'lab': {
            title: 'Lab Test Requests',
            icon: 'fas fa-vial',
            description: 'Convenient online lab test requests with electronic results and physician interpretation. Access comprehensive laboratory services from the comfort of your home.',
            features: [
                'Online test requests and prescriptions',
                'Partner lab locations nationwide',
                'Electronic result delivery',
                'Physician interpretation of results',
                'Follow-up consultations included',
                'Comprehensive test panels available',
                'Insurance pre-authorization support'
            ],
            process: [
                { step: '1', title: 'Request', description: 'Order tests online' },
                { step: '2', title: 'Visit', description: 'Visit partner lab location' },
                { step: '3', title: 'Results', description: 'Receive electronic results' },
                { step: '4', title: 'Review', description: 'Consultation with doctor' }
            ],
            duration: 'Varies by test',
            price: 'Depends on tests required',
            appointmentValue: 'lab'
        },
        'dermatology': {
            title: 'Dermatology Services',
            icon: 'fas fa-allergies',
            description: 'Specialized skin care consultations, including image-based assessments for various dermatological conditions. Get expert care for your skin health concerns.',
            features: [
                'Acne treatment and management',
                'Skin cancer screenings',
                'Rash and eczema evaluation',
                'Psoriasis treatment plans',
                'Hair and scalp disorders',
                'Photo-based consultations',
                'Prescription skincare treatments'
            ],
            process: [
                { step: '1', title: 'Upload', description: 'Share photos of concern' },
                { step: '2', title: 'Consult', description: 'Video consultation' },
                { step: '3', title: 'Treatment', description: 'Personalized treatment plan' },
                { step: '4', title: 'Follow-up', description: 'Progress monitoring' }
            ],
            duration: '30 minutes',
            price: 'Starting at $85',
            appointmentValue: 'dermatology'
        },
        'school': {
            title: 'School Health Program',
            icon: 'fas fa-school',
            description: 'Comprehensive health services for educational institutions including health screenings, wellness education, and staff training programs.',
            features: [
                'Student health assessments',
                'Immunization compliance tracking',
                'Health education workshops',
                'Staff wellness programs',
                'Emergency response planning',
                'Mental health support services',
                'Sports physical examinations'
            ],
            process: [
                { step: '1', title: 'Assessment', description: 'School health needs evaluation' },
                { step: '2', title: 'Planning', description: 'Customized program design' },
                { step: '3', title: 'Implementation', description: 'Program rollout and training' },
                { step: '4', title: 'Evaluation', description: 'Ongoing program assessment' }
            ],
            duration: 'Custom programs',
            price: 'Contact for pricing',
            appointmentValue: 'school'
        }
    };

    // ========== INITIALIZATION ==========
    initializeApp();

    function initializeApp() {
        setupAppointmentModal();
        setupServiceModal();
        setupContactForm();
        setupMobileMenu();
        setupSmoothScrolling();
        setupDateRestrictions();
        console.log('All features initialized successfully');
    }

    // ========== APPOINTMENT MODAL ==========
    function setupAppointmentModal() {
        if (!appointmentModal || !appointmentCloseBtn || !appointmentForm) {
            console.error('Appointment modal elements not found');
            return;
        }

        // Only target buttons that explicitly say "Book Appointment" in navigation
        const bookAppointmentButtons = document.querySelectorAll('.book-appointment-btn, .btn[href="#"]');
        
        bookAppointmentButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                openAppointmentModal();
            });
        });

        // Close modal events
        appointmentCloseBtn.addEventListener('click', closeAppointmentModal);
        
        window.addEventListener('click', function(e) {
            if (e.target === appointmentModal) {
                closeAppointmentModal();
            }
        });

        // Form submission
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAppointmentSubmission(this);
        });
    }

    function handleAppointmentSubmission(form) {
        const submitBtn = form.querySelector('.btn-submit');
        if (!submitBtn) {
            console.error('Submit button not found');
            return;
        }

        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Booking...';
        submitBtn.style.opacity = '0.7';

        // Get form data
        const formData = new FormData(form);
        
        // Send to Formspree
        fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                showNotification('Appointment booked successfully! We have received your booking request and will contact you shortly to confirm your appointment. Thank you for choosing E-Health Clinic!', 'success');
                form.reset();
                closeAppointmentModal();
            } else {
                throw new Error('Form submission failed');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Sorry, there was an error booking your appointment. Please try again or contact us directly at +254725 410 025.', 'error');
        })
        .finally(() => {
            // Remove loading state
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.opacity = '1';
        });
    }

    // ========== SERVICE MODAL ==========
    function setupServiceModal() {
        if (!serviceModal || !serviceCloseBtn) {
            console.error('Service modal elements not found');
            return;
        }

        // Learn More buttons - ONLY in service cards
        document.querySelectorAll('.service-card .btn').forEach(button => {
            // Check if button text is "Learn More" to be sure
            if (button.textContent.trim().toLowerCase().includes('learn more')) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const serviceCard = this.closest('.service-card');
                    const serviceTitle = serviceCard.querySelector('h3').textContent;
                    const serviceKey = getServiceKey(serviceTitle);
                    openServiceModal(serviceKey);
                });
            }
        });

        // Close modal events
        serviceCloseBtn.addEventListener('click', closeServiceModal);
        
        window.addEventListener('click', function(e) {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });
    }

    function getServiceKey(title) {
        const keyMap = {
            'General Consultation': 'general',
            'Maternal & Child Health': 'maternal',
            'Family Planning Services': 'family',
            'Lab Test Requests': 'lab',
            'Dermatology Services': 'dermatology',
            'School Health Program': 'school'
        };
        return keyMap[title] || 'general';
    }

    function openServiceModal(serviceKey) {
        const service = serviceDetails[serviceKey];
        if (!service) return;

        currentServiceKey = serviceKey;
        serviceModalTitle.textContent = service.title;
        serviceModalContent.innerHTML = generateServiceContent(service);

        // Add event listeners to dynamic buttons
        setTimeout(() => {
            const bookServiceBtn = document.querySelector('.book-from-service');
            const closeServiceBtn = document.querySelector('.service-close-btn');
            
            if (bookServiceBtn) {
                bookServiceBtn.addEventListener('click', function() {
                    closeServiceModal();
                    setTimeout(() => {
                        openAppointmentModal();
                        // Pre-fill the service
                        setTimeout(() => {
                            const serviceSelect = document.getElementById('serviceType');
                            if (serviceSelect && currentServiceKey) {
                                const service = serviceDetails[currentServiceKey];
                                serviceSelect.value = service.appointmentValue;
                            }
                        }, 100);
                    }, 300);
                });
            }
            
            if (closeServiceBtn) {
                closeServiceBtn.addEventListener('click', closeServiceModal);
            }
        }, 100);

        serviceModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function generateServiceContent(service) {
        return `
            <div class="service-details">
                <div class="service-hero">
                    <div class="service-icon-large">
                        <i class="${service.icon}"></i>
                    </div>
                    <div class="service-hero-content">
                        <h3>${service.title}</h3>
                        <p class="service-description">${service.description}</p>
                        <div style="display: flex; gap: 20px; margin-top: 15px; flex-wrap: wrap;">
                            <span><strong>Duration:</strong> ${service.duration}</span>
                            <span><strong>Price:</strong> ${service.price}</span>
                        </div>
                    </div>
                </div>

                <div class="service-features">
                    <h4>What's Included</h4>
                    <ul>
                        ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>

                <div>
                    <h4>How It Works</h4>
                    <div class="service-process">
                        ${service.process.map(step => `
                            <div class="process-step">
                                <div class="process-step-number">${step.step}</div>
                                <h5>${step.title}</h5>
                                <p>${step.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="service-actions">
                    <button class="btn book-from-service">Book This Service</button>
                    <button class="btn btn-secondary service-close-btn">Close</button>
                </div>
            </div>
        `;
    }

    function closeServiceModal() {
        if (serviceModal) {
            serviceModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            currentServiceKey = '';
        }
    }

    // ========== CONTACT FORM ==========
    function setupContactForm() {
        if (!contactForm) return;

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmission(this);
        });
    }

    function handleContactSubmission(form) {
        const submitBtn = form.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';

        const formData = new FormData(form);
        
        fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                showNotification('We have received your message and we will give you feedback shortly. Thank you for contacting E-Health Clinic!', 'success');
                form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Sorry, there was an error sending your message. Please try again or email us directly at ehealthclinic@gmail.com', 'error');
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            submitBtn.style.opacity = '1';
        });
    }

    // ========== NOTIFICATION SYSTEM ==========
    function showNotification(message, type = 'success') {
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
            <div style="display: flex; align-items: center; gap: 10px; padding: 15px 20px;">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <span style="font-weight: 500;">${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 14px;
            max-width: 500px;
            animation: slideIn 0.3s ease;
        `;
        
        // Add animation styles
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
    }

    // ========== MOBILE MENU ==========
    function setupMobileMenu() {
        if (!mobileToggle || !navMenu) return;

        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // ========== SMOOTH SCROLLING ==========
    function setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    window.scrollTo({
                        top: targetElement.offsetTop - headerHeight,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ========== DATE RESTRICTIONS ==========
    function setupDateRestrictions() {
        const dateInput = document.getElementById('appointmentDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
            
            // Set max date to 3 months from now
            const maxDate = new Date();
            maxDate.setMonth(maxDate.getMonth() + 3);
            dateInput.max = maxDate.toISOString().split('T')[0];
        }
    }

    // ========== MODAL FUNCTIONS ==========
    function openAppointmentModal() {
        if (appointmentModal) {
            appointmentModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            setTimeout(() => {
                const firstInput = document.getElementById('patientName');
                if (firstInput) firstInput.focus();
            }, 300);
        }
    }

    function closeAppointmentModal() {
        if (appointmentModal) {
            appointmentModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    // ========== ESC KEY SUPPORT ==========
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (appointmentModal && appointmentModal.style.display === 'block') closeAppointmentModal();
            if (serviceModal && serviceModal.style.display === 'block') closeServiceModal();
        }
    });

    // ========== GLOBAL FUNCTIONS ==========
    window.openServiceModal = openServiceModal;
    window.closeServiceModal = closeServiceModal;
    window.openModal = openAppointmentModal;
    window.closeModal = closeAppointmentModal;
});
// // Add this function to your existing JavaScript
// async function saveToGoogleSheets(appointmentData) {
//     // REPLACE THIS WITH YOUR ACTUAL GOOGLE SCRIPT URL
//     const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwchTX4vOMoVh9Hr77xez9J_L0yiBjduF98a0xAOORXw508jSXSO0xCiFheqwoWlVjj/exec;
    
//     try {
//         const response = await fetch(GOOGLE_SCRIPT_URL, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(appointmentData)
//         });
        
//         const result = await response.json();
//         console.log('Google Sheets save result:', result);
//         return result;
//     } catch (error) {
//         console.error('Google Sheets save error:', error);
//         // Don't throw error - we don't want form submission to fail
//         return { result: 'error', error: error.toString() };
//     }
// }

// // Update your existing handleAppointmentSubmission function
// function handleAppointmentSubmission(form) {
//     const submitBtn = form.querySelector('.btn-submit');
//     const originalText = submitBtn.textContent;

//     // Show loading state
//     submitBtn.disabled = true;
//     submitBtn.textContent = 'Booking...';
//     submitBtn.style.opacity = '0.7';

//     // Get form data
//     const appointmentData = {
//         name: document.getElementById('patientName').value,
//         email: document.getElementById('patientEmail').value,
//         phone: document.getElementById('patientPhone').value,
//         service: document.getElementById('serviceType').value,
//         date: document.getElementById('appointmentDate').value,
//         time: document.getElementById('appointmentTime').value,
//         notes: document.getElementById('additionalNotes').value
//     };

//     console.log('Saving appointment data:', appointmentData);

//     // Send to both services
//     Promise.all([
//         // Formspree for emails
//         fetch(form.action, {
//             method: 'POST',
//             body: new FormData(form),
//             headers: { 'Accept': 'application/json' }
//         }),
        
//         // Google Sheets for database
//         saveToGoogleSheets(appointmentData)
//     ])
//     .then(([formspreeResponse, dbResult]) => {
//         return Promise.all([formspreeResponse.json(), dbResult]);
//     })
//     .then(([formspreeResult, dbResult]) => {
//         console.log('Results:', { formspreeResult, dbResult });
        
//         // Success if either service works
//         if (formspreeResult.ok || dbResult.result === 'success') {
//             showNotification('Appointment booked successfully! We have received your booking and will contact you shortly.', 'success');
//             form.reset();
//             closeModal();
//         } else {
//             throw new Error('Submission failed');
//         }
//     })
//     .catch(error => {
//         console.error('Submission error:', error);
//         showNotification('Appointment received! If you don\'t hear from us within 24 hours, please call +254725 410 025.', 'success');
//         form.reset();
//         closeModal();
//     })
//     .finally(() => {
//         submitBtn.disabled = false;
//         submitBtn.textContent = originalText;
//         submitBtn.style.opacity = '1';
//     });
// }