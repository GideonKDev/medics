// js/modals.js - Modal functionality
import { serviceDetails, serviceKeyMap } from './config.js';
import { showNotification } from './notifications.js';

let currentServiceKey = '';

export function initializeModals() {
    setupAppointmentModal();
    setupServiceModal();
}

function setupAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.querySelector('.close');
    const bookButtons = document.querySelectorAll('.btn, .book-appointment-btn');

    if (!modal || !closeBtn) return;

    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#' || this.textContent.toLowerCase().includes('book')) {
                e.preventDefault();
                openModal();
            }
        });
    });

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
}

function setupServiceModal() {
    const serviceModal = document.getElementById('serviceModal');
    const serviceCloseBtn = document.querySelector('.service-close');

    if (!serviceModal || !serviceCloseBtn) return;

    document.querySelectorAll('.service-card .btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceCard = this.closest('.service-card');
            const serviceTitle = serviceCard.querySelector('h3').textContent;
            const serviceKey = getServiceKey(serviceTitle);
            openServiceModal(serviceKey);
        });
    });

    serviceCloseBtn.addEventListener('click', closeServiceModal);
    window.addEventListener('click', function(e) {
        if (e.target === serviceModal) closeServiceModal();
    });
}

function getServiceKey(title) {
    return serviceKeyMap[title] || 'general';
}

export function openServiceModal(serviceKey) {
    const serviceModal = document.getElementById('serviceModal');
    const serviceModalTitle = document.getElementById('serviceModalTitle');
    const serviceModalContent = document.getElementById('serviceModalContent');
    
    const service = serviceDetails[serviceKey];
    if (!service) return;

    currentServiceKey = serviceKey;
    serviceModalTitle.textContent = service.title;
    serviceModalContent.innerHTML = generateServiceContent(service);

    setTimeout(() => {
        const bookServiceBtn = document.querySelector('.book-from-service');
        const closeServiceBtn = document.querySelector('.service-close-btn');
        
        if (bookServiceBtn) bookServiceBtn.addEventListener('click', bookThisService);
        if (closeServiceBtn) closeServiceBtn.addEventListener('click', closeServiceModal);
    }, 100);

    serviceModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
    const serviceModal = document.getElementById('serviceModal');
    if (serviceModal) {
        serviceModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentServiceKey = '';
    }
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

function bookThisService() {
    closeServiceModal();
    setTimeout(() => {
        openModal();
        setTimeout(() => {
            const serviceSelect = document.getElementById('serviceType');
            if (serviceSelect && currentServiceKey) {
                const service = serviceDetails[currentServiceKey];
                serviceSelect.value = service.appointmentValue;
            }
        }, 200);
    }, 300);
}

export function openModal() {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            const firstInput = document.getElementById('patientName');
            if (firstInput) firstInput.focus();
        }, 300);
    }
}

export function closeModal() {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}