// ============================================
// STUDENT FEEDBACK PORTAL - JAVASCRIPT
// ============================================

// ===== MOBILE MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
});

// ===== IMAGE CAROUSEL =====
class ImageCarousel {
    constructor(carouselId) {
        this.carousel = document.getElementById(carouselId);
        if (!this.carousel) return;
        
        this.slides = this.carousel.querySelectorAll('.carousel-slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        // Button event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Indicator event listeners
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.previousSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
        
        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        this.carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
        
        // Start autoplay
        this.startAutoPlay();
        
        // Pause autoplay on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    showSlide(index) {
        // Remove active class from all slides and indicators
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        this.slides[index].classList.add('active');
        this.indicators[index].classList.add('active');
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(this.currentSlide);
    }
    
    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(this.currentSlide);
    }
    
    goToSlide(index) {
        this.currentSlide = index;
        this.showSlide(this.currentSlide);
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ImageCarousel('imageCarousel');
});

// ===== COMPREHENSIVE FORM VALIDATION =====
document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedbackForm');
    const contactForm = document.getElementById('contactForm');
    
    if (feedbackForm) {
        // Real-time validation for each field
        setupFieldValidation();
        
        // Form submission
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate entire form
            if (validateFeedbackForm()) {
                // Show success message
                showSuccessMessage();
                
                // Collect and log form data
                const formData = collectFormData(feedbackForm);
                console.log('Feedback submitted:', formData);
                
                // Reset form after delay
                setTimeout(() => {
                    feedbackForm.reset();
                    hideSuccessMessage();
                    clearAllErrors();
                }, 3000);
            } else {
                // Scroll to first error
                const firstError = document.querySelector('.form-group.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            }
        });
    }
});

// Setup real-time validation for all fields
function setupFieldValidation() {
    // Text inputs
    const nameInput = document.getElementById('studentName');
    const emailInput = document.getElementById('studentEmail');
    const idInput = document.getElementById('studentId');
    const phoneInput = document.getElementById('studentPhone');
    const courseNameInput = document.getElementById('courseName');
    const lecturerInput = document.getElementById('lecturerName');
    
    // Selects
    const programSelect = document.getElementById('program');
    const yearSelect = document.getElementById('yearOfStudy');
    const semesterSelect = document.getElementById('semester');
    const attendanceSelect = document.getElementById('attendance');
    
    // Textareas
    const strengthsTextarea = document.getElementById('strengths');
    const improvementsTextarea = document.getElementById('improvements');
    const learningOutcomesTextarea = document.getElementById('learningOutcomes');
    const practicalApplicationTextarea = document.getElementById('practicalApplication');
    
    // Add blur event listeners (validate when user leaves field)
    if (nameInput) {
        nameInput.addEventListener('blur', () => validateName());
        nameInput.addEventListener('input', () => clearError('studentName'));
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', () => validateEmail());
        emailInput.addEventListener('input', () => clearError('studentEmail'));
    }
    
    if (idInput) {
        idInput.addEventListener('blur', () => validateStudentId());
        idInput.addEventListener('input', () => clearError('studentId'));
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', () => validatePhone());
        phoneInput.addEventListener('input', () => clearError('studentPhone'));
    }
    
    if (courseNameInput) {
        courseNameInput.addEventListener('blur', () => validateCourseName());
        courseNameInput.addEventListener('input', () => clearError('courseName'));
    }
    
    if (lecturerInput) {
        lecturerInput.addEventListener('blur', () => validateLecturer());
        lecturerInput.addEventListener('input', () => clearError('lecturerName'));
    }
    
    if (programSelect) {
        programSelect.addEventListener('change', () => validateProgram());
    }
    
    if (yearSelect) {
        yearSelect.addEventListener('change', () => validateYear());
    }
    
    if (semesterSelect) {
        semesterSelect.addEventListener('change', () => validateSemester());
    }
    
    if (attendanceSelect) {
        attendanceSelect.addEventListener('change', () => validateAttendance());
    }
    
    if (strengthsTextarea) {
        strengthsTextarea.addEventListener('blur', () => validateStrengths());
        strengthsTextarea.addEventListener('input', () => {
            updateCharCount('strengths');
            clearError('strengths');
        });
    }
    
    if (improvementsTextarea) {
        improvementsTextarea.addEventListener('blur', () => validateImprovements());
        improvementsTextarea.addEventListener('input', () => {
            updateCharCount('improvements');
            clearError('improvements');
        });
    }
    
    if (learningOutcomesTextarea) {
        learningOutcomesTextarea.addEventListener('blur', () => validateLearningOutcomes());
        learningOutcomesTextarea.addEventListener('input', () => {
            updateCharCount('learningOutcomes');
            clearError('learningOutcomes');
        });
    }
    
    if (practicalApplicationTextarea) {
        practicalApplicationTextarea.addEventListener('blur', () => validatePracticalApplication());
        practicalApplicationTextarea.addEventListener('input', () => {
            updateCharCount('practicalApplication');
            clearError('practicalApplication');
        });
    }
    
    // Radio buttons
    const radioGroups = ['courseRating', 'teachingQuality', 'materialsQuality', 'workload', 'assessmentFairness', 'recommend', 'continueLearning'];
    radioGroups.forEach(groupName => {
        const radios = document.querySelectorAll(`input[name="${groupName}"]`);
        radios.forEach(radio => {
            radio.addEventListener('change', () => clearError(groupName));
        });
    });
    
    // Checkboxes
    const checkboxes = document.querySelectorAll('input[name="feedbackAreas"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => clearError('feedbackAreas'));
    });
}

// Individual validation functions
function validateName() {
    const nameInput = document.getElementById('studentName');
    const value = nameInput.value.trim();
    
    if (value === '') {
        showError('studentName', 'nameError', 'Please enter your full name');
        return false;
    }
    
    if (value.length < 3) {
        showError('studentName', 'nameError', 'Name must be at least 3 characters long');
        return false;
    }
    
    if (!/^[a-zA-Z\s]+$/.test(value)) {
        showError('studentName', 'nameError', 'Name should only contain letters and spaces');
        return false;
    }
    
    showSuccess('studentName');
    return true;
}

function validateEmail() {
    const emailInput = document.getElementById('studentEmail');
    const value = emailInput.value.trim();
    
    if (value === '') {
        showError('studentEmail', 'emailError', 'Please enter your email address');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        showError('studentEmail', 'emailError', 'Please enter a valid email address');
        return false;
    }
    
    // Check for university email (optional but recommended)
    if (!value.includes('university.edu') && !value.includes('.edu')) {
        showError('studentEmail', 'emailError', 'Please use your university email address');
        return false;
    }
    
    showSuccess('studentEmail');
    return true;
}

function validateStudentId() {
    const idInput = document.getElementById('studentId');
    const value = idInput.value.trim();
    
    if (value === '') {
        showError('studentId', 'idError', 'Please enter your student ID');
        return false;
    }
    
    // Format: Letter followed by 8 digits (e.g., S12345678)
    const idRegex = /^[A-Za-z]\d{8}$/;
    if (!idRegex.test(value)) {
        showError('studentId', 'idError', 'Student ID must be a letter followed by 8 digits (e.g., S12345678)');
        return false;
    }
    
    showSuccess('studentId');
    return true;
}

function validatePhone() {
    const phoneInput = document.getElementById('studentPhone');
    const value = phoneInput.value.trim();
    
    if (value === '') {
        showError('studentPhone', 'phoneError', 'Please enter your phone number');
        return false;
    }
    
    // Remove spaces and dashes for validation
    const cleanPhone = value.replace(/[\s-]/g, '');
    
    if (!/^\d{10,11}$/.test(cleanPhone)) {
        showError('studentPhone', 'phoneError', 'Phone number must be 10-11 digits');
        return false;
    }
    
    showSuccess('studentPhone');
    return true;
}

function validateProgram() {
    const programSelect = document.getElementById('program');
    const value = programSelect.value;
    
    if (value === '') {
        showError('program', 'programError', 'Please select your program of study');
        return false;
    }
    
    showSuccess('program');
    return true;
}

function validateYear() {
    const yearSelect = document.getElementById('yearOfStudy');
    const value = yearSelect.value;
    
    if (value === '') {
        showError('yearOfStudy', 'yearError', 'Please select your year of study');
        return false;
    }
    
    showSuccess('yearOfStudy');
    return true;
}

function validateSemester() {
    const semesterSelect = document.getElementById('semester');
    const value = semesterSelect.value;
    
    if (value === '') {
        showError('semester', 'semesterError', 'Please select current semester');
        return false;
    }
    
    showSuccess('semester');
    return true;
}

function validateCourseName() {
    const courseInput = document.getElementById('courseName');
    const value = courseInput.value.trim();
    
    if (value === '') {
        showError('courseName', 'courseNameError', 'Please enter the course name or code');
        return false;
    }
    
    if (value.length < 5) {
        showError('courseName', 'courseNameError', 'Course name must be at least 5 characters');
        return false;
    }
    
    showSuccess('courseName');
    return true;
}

function validateLecturer() {
    const lecturerInput = document.getElementById('lecturerName');
    const value = lecturerInput.value.trim();
    
    if (value === '') {
        showError('lecturerName', 'lecturerError', 'Please enter the lecturer\'s name');
        return false;
    }
    
    if (value.length < 3) {
        showError('lecturerName', 'lecturerError', 'Lecturer name must be at least 3 characters');
        return false;
    }
    
    showSuccess('lecturerName');
    return true;
}

function validateAttendance() {
    const attendanceSelect = document.getElementById('attendance');
    const value = attendanceSelect.value;
    
    if (value === '') {
        showError('attendance', 'attendanceError', 'Please select your attendance rate');
        return false;
    }
    
    showSuccess('attendance');
    return true;
}

function validateRadioGroup(groupName, errorId, errorMessage) {
    const radios = document.querySelectorAll(`input[name="${groupName}"]`);
    const checked = Array.from(radios).some(radio => radio.checked);
    
    if (!checked) {
        showError(groupName, errorId, errorMessage);
        return false;
    }
    
    clearError(groupName);
    return true;
}

function validateCheckboxGroup() {
    const checkboxes = document.querySelectorAll('input[name="feedbackAreas"]:checked');
    
    if (checkboxes.length === 0) {
        showError('feedbackAreas', 'feedbackAreasError', 'Please select at least one feedback area');
        return false;
    }
    
    clearError('feedbackAreas');
    return true;
}

function validateStrengths() {
    const textarea = document.getElementById('strengths');
    const value = textarea.value.trim();
    
    if (value === '') {
        showError('strengths', 'strengthsError', 'Please describe the course strengths');
        return false;
    }
    
    if (value.length < 20) {
        showError('strengths', 'strengthsError', `Please enter at least 20 characters (${value.length}/20)`);
        return false;
    }
    
    if (value.length > 500) {
        showError('strengths', 'strengthsError', 'Maximum 500 characters allowed');
        return false;
    }
    
    showSuccess('strengths');
    return true;
}

function validateImprovements() {
    const textarea = document.getElementById('improvements');
    const value = textarea.value.trim();
    
    if (value === '') {
        showError('improvements', 'improvementsError', 'Please provide improvement suggestions');
        return false;
    }
    
    if (value.length < 20) {
        showError('improvements', 'improvementsError', `Please enter at least 20 characters (${value.length}/20)`);
        return false;
    }
    
    if (value.length > 500) {
        showError('improvements', 'improvementsError', 'Maximum 500 characters allowed');
        return false;
    }
    
    showSuccess('improvements');
    return true;
}

function validateLearningOutcomes() {
    const textarea = document.getElementById('learningOutcomes');
    const value = textarea.value.trim();
    
    if (value === '') {
        showError('learningOutcomes', 'learningOutcomesError', 'Please describe if the course met your expectations');
        return false;
    }
    
    if (value.length < 20) {
        showError('learningOutcomes', 'learningOutcomesError', `Please enter at least 20 characters (${value.length}/20)`);
        return false;
    }
    
    if (value.length > 500) {
        showError('learningOutcomes', 'learningOutcomesError', 'Maximum 500 characters allowed');
        return false;
    }
    
    showSuccess('learningOutcomes');
    return true;
}

function validatePracticalApplication() {
    const textarea = document.getElementById('practicalApplication');
    const value = textarea.value.trim();
    
    if (value === '') {
        showError('practicalApplication', 'practicalApplicationError', 'Please describe the practical application of the course');
        return false;
    }
    
    if (value.length < 20) {
        showError('practicalApplication', 'practicalApplicationError', `Please enter at least 20 characters (${value.length}/20)`);
        return false;
    }
    
    if (value.length > 500) {
        showError('practicalApplication', 'practicalApplicationError', 'Maximum 500 characters allowed');
        return false;
    }
    
    showSuccess('practicalApplication');
    return true;
}

// Complete form validation
function validateFeedbackForm() {
    let isValid = true;
    
    // Validate all required fields
    isValid = validateName() && isValid;
    isValid = validateEmail() && isValid;
    isValid = validateStudentId() && isValid;
    isValid = validatePhone() && isValid;
    isValid = validateProgram() && isValid;
    isValid = validateYear() && isValid;
    isValid = validateSemester() && isValid;
    isValid = validateCourseName() && isValid;
    isValid = validateLecturer() && isValid;
    isValid = validateAttendance() && isValid;
    
    // Validate radio groups
    isValid = validateRadioGroup('courseRating', 'courseRatingError', 'Please rate the overall course') && isValid;
    isValid = validateRadioGroup('teachingQuality', 'teachingQualityError', 'Please rate the teaching quality') && isValid;
    isValid = validateRadioGroup('materialsQuality', 'materialsQualityError', 'Please rate the course materials') && isValid;
    isValid = validateRadioGroup('workload', 'workloadError', 'Please rate the course workload') && isValid;
    isValid = validateRadioGroup('assessmentFairness', 'assessmentFairnessError', 'Please rate the assessment fairness') && isValid;
    isValid = validateRadioGroup('recommend', 'recommendError', 'Please indicate if you would recommend this course') && isValid;
    isValid = validateRadioGroup('continueLearning', 'continueLearningError', 'Please indicate your likelihood to continue') && isValid;
    
    // Validate checkboxes
    isValid = validateCheckboxGroup() && isValid;
    
    // Validate textareas
    isValid = validateStrengths() && isValid;
    isValid = validateImprovements() && isValid;
    isValid = validateLearningOutcomes() && isValid;
    isValid = validatePracticalApplication() && isValid;
    
    return isValid;
}

// Helper functions for showing/hiding errors
function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(errorId);
    const formGroup = field?.closest('.form-group');
    
    if (formGroup) {
        formGroup.classList.add('error');
        formGroup.classList.remove('success');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function showSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field?.closest('.form-group');
    
    if (formGroup) {
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
    }
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field?.closest('.form-group');
    
    if (formGroup) {
        formGroup.classList.remove('error');
        formGroup.classList.remove('success');
        
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }
}

function clearAllErrors() {
    const allErrors = document.querySelectorAll('.error-message');
    const allFormGroups = document.querySelectorAll('.form-group');
    
    allErrors.forEach(error => error.classList.remove('show'));
    allFormGroups.forEach(group => {
        group.classList.remove('error');
        group.classList.remove('success');
    });
}

// Character counter for textareas
function updateCharCount(textareaId) {
    const textarea = document.getElementById(textareaId);
    if (!textarea) return;
    
    const maxLength = textarea.getAttribute('maxlength') || 500;
    const currentLength = textarea.value.length;
    
    // Find or create character counter
    let counter = textarea.parentElement.querySelector('.char-counter');
    if (!counter) {
        counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.fontSize = '0.85rem';
        counter.style.color = 'var(--text-light)';
        counter.style.marginTop = '0.25rem';
        counter.style.textAlign = 'right';
        textarea.parentElement.appendChild(counter);
    }
    
    counter.textContent = `${currentLength} / ${maxLength} characters`;
    
    if (currentLength > maxLength * 0.9) {
        counter.style.color = 'var(--accent-color)';
    } else {
        counter.style.color = 'var(--text-light)';
    }
}

// Contact form validation
function validateContactForm() {
    const form = document.getElementById('contactForm');
    
    const name = form.querySelector('#contactName').value;
    const email = form.querySelector('#contactEmail').value;
    const subject = form.querySelector('#subject').value;
    const message = form.querySelector('#message').value;
    
    if (!name.trim()) {
        alert('Please enter your name.');
        return false;
    }
    
    if (!email.trim() || !isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!subject.trim()) {
        alert('Please enter a subject.');
        return false;
    }
    
    if (!message.trim()) {
        alert('Please enter your message.');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    const form = document.getElementById('feedbackForm');
    
    if (successMessage && form) {
        successMessage.style.display = 'block';
        form.style.display = 'none';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function hideSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    const form = document.getElementById('feedbackForm');
    
    if (successMessage && form) {
        successMessage.style.display = 'none';
        form.style.display = 'block';
    }
}

function collectFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            // Handle multiple values (like checkboxes)
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }
    
    return data;
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for hash links on the same page
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow on scroll
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(44, 95, 124, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(44, 95, 124, 0.08)';
    }
    
    lastScrollTop = scrollTop;
});

// ===== ANIMATE ON SCROLL =====
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .service-card, .stat-card, .insight-card, .story-card, .infographic-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
});

// ===== FORM INPUT ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea, select');
    
    inputs.forEach(input => {
        // Add focus effects
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.01)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // Character counter for textareas
        if (input.tagName === 'TEXTAREA') {
            const maxLength = input.getAttribute('maxlength');
            if (maxLength) {
                const counter = document.createElement('div');
                counter.className = 'char-counter';
                counter.style.fontSize = '0.85rem';
                counter.style.color = 'var(--text-light)';
                counter.style.marginTop = '0.25rem';
                counter.textContent = `0 / ${maxLength} characters`;
                
                input.parentElement.appendChild(counter);
                
                input.addEventListener('input', function() {
                    const length = this.value.length;
                    counter.textContent = `${length} / ${maxLength} characters`;
                    
                    if (length > maxLength * 0.9) {
                        counter.style.color = 'var(--accent-color)';
                    } else {
                        counter.style.color = 'var(--text-light)';
                    }
                });
            }
        }
    });
});

// ===== PRINT FUNCTIONALITY =====
function printPage() {
    window.print();
}

// ===== DATA TABLE ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    const tables = document.querySelectorAll('.data-table');
    
    tables.forEach(table => {
        // Add row hover effects
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.cursor = 'pointer';
            });
        });
        
        // Make table rows expandable (optional feature)
        rows.forEach((row, index) => {
            row.addEventListener('click', function() {
                // You can add expand/collapse functionality here
                console.log('Row clicked:', index);
            });
        });
    });
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Get current date formatted
function getCurrentDate() {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c Student Feedback Portal ', 'background: #2c5f7c; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Developed for Business Analytics Students ', 'background: #d4a574; color: white; font-size: 14px; padding: 5px; border-radius: 3px;');
console.log('Version 1.0.0 | © 2025');