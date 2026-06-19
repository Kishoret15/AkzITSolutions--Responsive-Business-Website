document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks'); 
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
    }
    const navItems = document.querySelectorAll('.nav-links a');
    
    navItems.forEach(function(link) {
        link.addEventListener('click', function(e) {
            if (navLinks && navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
            }
            navItems.forEach(function(item) {
                item.classList.remove('active');
            }); 
            this.classList.add('active');
        });
    });
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault(); 
                
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    const sections = document.querySelectorAll('section[id]'); 
    if (sections.length > 0 && navItems.length > 0) {
        window.addEventListener('scroll', function() {
            let current = '';
            sections.forEach(function(section) {
                const sectionTop = section.offsetTop - 120; 
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                    current = section.getAttribute('id');
                }
            });
            navItems.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });
    }
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const name = this.querySelector('input[type="text"]');
            const email = this.querySelector('input[type="email"]');
            const subject = this.querySelector('input[placeholder="Subject"]');
            const message = this.querySelector('textarea');
            let isValid = true;
            let errorMessage = '';
            
            if (!name.value.trim()) {
                isValid = false;
                errorMessage += 'Please enter your full name.\n';
                name.style.borderColor = 'crimson';
            } else {
                name.style.borderColor = 'lightgray';
            }
            
            if (!email.value.trim()) {
                isValid = false;
                errorMessage += 'Please enter your email address.\n';
                email.style.borderColor = 'crimson';
            } else {
                email.style.borderColor = 'lightgray';
            }
            
            if (!subject.value.trim()) {
                isValid = false;
                errorMessage += 'Please enter a subject.\n';
                subject.style.borderColor = 'crimson';
            } else {
                subject.style.borderColor = 'lightgray';
            }
            
            if (!message.value.trim()) {
                isValid = false;
                errorMessage += 'Please enter your message.\n';
                message.style.borderColor = 'crimson';
            } else {
                message.style.borderColor = 'lightgray';
            }
            if (isValid) {
                const submitBtn = this.querySelector('.btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                setTimeout(function() {
                    contactForm.reset();
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                    submitBtn.style.background = 'mediumseagreen';
                    name.style.borderColor = 'lightgray';
                    email.style.borderColor = 'lightgray';
                    subject.style.borderColor = 'lightgray';
                    message.style.borderColor = 'lightgray';
                    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
                    setTimeout(function() {
                        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send message';
                        submitBtn.style.background = 'royalblue';
                        submitBtn.disabled = false;
                    }, 2000);
                    
                }, 1500);
                
            } else {
                alert('Please fix the following errors:\n' + errorMessage);
            }
        });
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(function(input) {
            input.addEventListener('focus', function() {
                this.style.borderColor = 'royalblue';
            });
            
            input.addEventListener('blur', function() {
                if (this.value.trim()) {
                    this.style.borderColor = 'lightgray';
                }
            });
        });
    }
    const getStartedBtn = document.querySelector('.hero .btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function(e) {
        });
    }
    if (navToggle) {
        navToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }
    console.log('🚀 Vanguard Business Website');
    console.log('✨ Built with care and attention to detail.');
    console.log('📧 Need help? Contact us at hello@vanguard.co');
    
});