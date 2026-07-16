document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       THEME MANAGER
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check saved theme or system theme
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const currentTheme = savedTheme || systemTheme;
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });

    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navMenu.classList.toggle('open');
        });
        
        // Close menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navMenu.classList.remove('open');
            });
        });
    }

    /* ==========================================================================
       SCROLL INDICATORS & ACTIVE NAV LINK SYNC
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky Header class
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active Link Highlights
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Capture which section is in focus
            if (window.scrollY >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       HERO DYNAMIC TYPING EFFECT
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const words = ["MCA Student", "Data Analyst", "Machine Learning Enthusiast", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        // State transitions
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at the end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before starting to type
        }
        
        setTimeout(typeEffect, typingSpeed);
    }
    
    if (typingText) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       SCROLL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const scrollTriggers = document.querySelectorAll('.scroll-trigger');
    const progressBars = document.querySelectorAll('.progress');
    const progressWidths = [];
    
    // Store and clear width for animation trigger
    progressBars.forEach((bar, index) => {
        progressWidths[index] = bar.style.width || '0%';
        bar.style.width = '0%';
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Trigger progress bar animations if the intersecting item is a skill card
                if (entry.target.classList.contains('skill-card')) {
                    const cardBars = entry.target.querySelectorAll('.progress');
                    cardBars.forEach(bar => {
                        const globalIndex = Array.from(progressBars).indexOf(bar);
                        if (globalIndex !== -1) {
                            bar.style.width = progressWidths[globalIndex];
                        }
                    });
                }
            }
        });
    }, observerOptions);

    scrollTriggers.forEach(trigger => {
        observer.observe(trigger);
    });

    /* ==========================================================================
       PROJECTS FILTER
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.classList.remove('hide');
                    // Add entry animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    /* ==========================================================================
       AMBIENT DESKTOP MOUSE GLOW
       ========================================================================== */
    // Only register mouse movements on desktop devices
    if (window.matchMedia('(min-width: 992px)').matches) {
        // Create custom mouse glow container style dynamically
        const glowStyle = document.createElement('style');
        glowStyle.innerHTML = `
            body::after {
                content: '';
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: radial-gradient(600px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(var(--accent-blue-rgb), 0.05), transparent 80%);
                z-index: -2;
                pointer-events: none;
                transition: background-color var(--transition-normal);
            }
            [data-theme="light"] body::after {
                background: radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(var(--accent-blue-rgb), 0.03), transparent 75%);
            }
        `;
        document.head.appendChild(glowStyle);

        document.addEventListener('mousemove', (e) => {
            document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
            document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
        });
    }

    /* ==========================================================================
       CONTACT FORM VALIDATION & AJAX SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const subjectInput = document.getElementById('subject').value.trim();
            const messageInput = document.getElementById('message').value.trim();
            
            if (!nameInput || !emailInput || !subjectInput || !messageInput) {
                alert("Please fill in all required fields.");
                return;
            }
            
            // Show feedback overlays (loader first)
            formFeedback.classList.remove('hidden');
            const spinner = formFeedback.querySelector('.feedback-spinner');
            const msg = formFeedback.querySelector('.feedback-message');
            
            spinner.style.display = 'block';
            msg.style.display = 'none';
            
            // Simulate network request delays
            setTimeout(() => {
                spinner.style.display = 'none';
                msg.style.display = 'block';
                
                // Reset inputs
                contactForm.reset();
                
                // Auto-close feedback modal after 5 seconds
                setTimeout(() => {
                    formFeedback.classList.add('hidden');
                }, 5000);
                
            }, 2000); // 2 second mock delay
        });
    }
});
