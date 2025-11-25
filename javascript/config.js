// js/config.js - Service data & configuration
export const serviceDetails = {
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

export const serviceKeyMap = {
    'General Consultation': 'general',
    'Maternal & Child Health': 'maternal',
    'Family Planning Services': 'family',
    'Lab Test Requests': 'lab',
    'Dermatology Services': 'dermatology',
    'School Health Program': 'school'
};