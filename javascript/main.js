// js/main.js - Main initialization
import { initializeModals, openServiceModal, openModal, closeServiceModal, closeModal } from './modals.js';
import { initializeForms } from './forms.js';
import { initializeNavigation } from './navigation.js';
import { initializeUtils } from './utils.js';

document.addEventListener('DOMContentLoaded', function() {
    initializeModals();
    initializeForms();
    initializeNavigation();
    initializeUtils();
});

// Make functions globally available for HTML onclick handlers
window.openServiceModal = openServiceModal;
window.closeServiceModal = closeServiceModal;
window.openModal = openModal;
window.closeModal = closeModal;