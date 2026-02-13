// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initModals();
    initForms();
    initFAQ();
    initBlogFiltering();
    initBlogPosts();
    initPasswordToggles();
    initMobileMenu();
    initThemeToggle();
});

// ===== Theme Toggle (Dark/Light Mode) =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', currentTheme);
    
    // Update icon based on current theme
    if (currentTheme === 'dark') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Toggle icons
        if (newTheme === 'dark') {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    });
}

// ===== Navigation System =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const ctaButtons = document.querySelectorAll('[data-page]');
    
    // Handle navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            navigateToPage(targetPage);
            
            // Close mobile menu if open
            const navLinksContainer = document.getElementById('navLinks');
            navLinksContainer.classList.remove('active');
        });
    });
    
    // Handle CTA button clicks
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            navigateToPage(targetPage);
        });
    });
    
    // Navigate to page function
    function navigateToPage(pageName) {
        // Remove active class from all pages and links
        pages.forEach(page => page.classList.remove('active'));
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to target page
        const targetPage = document.getElementById(pageName);
        if (targetPage) {
            targetPage.classList.add('active');
            
            // Update active nav link
            const activeLink = document.querySelector(`[data-page="${pageName}"]`);
            if (activeLink && activeLink.classList.contains('nav-link')) {
                activeLink.classList.add('active');
            }
            
            // Scroll to top smoothly
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}

// ===== Mobile Menu =====
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const close = document.getElementById('mobileMenuClose');
    const navLinks = document.getElementById('navLinks');
    
    toggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    close.addEventListener('click', function() {
        navLinks.classList.remove('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target) && !close.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });
}

// ===== Modal System =====
function initModals() {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const heroSignupBtn = document.getElementById('heroSignupBtn');
    
    const closeLogin = document.getElementById('closeLogin');
    const closeSignup = document.getElementById('closeSignup');
    
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');
    
    // Open login modal
    loginBtn.addEventListener('click', function() {
        openModal(loginModal);
    });
    
    // Open signup modal
    signupBtn.addEventListener('click', function() {
        openModal(signupModal);
    });
    
    heroSignupBtn.addEventListener('click', function() {
        openModal(signupModal);
    });
    
    // Close modals
    closeLogin.addEventListener('click', function() {
        closeModal(loginModal);
    });
    
    closeSignup.addEventListener('click', function() {
        closeModal(signupModal);
    });
    
    // Switch between modals
    switchToSignup.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal(loginModal);
        openModal(signupModal);
    });
    
    switchToLogin.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal(signupModal);
        openModal(loginModal);
    });
    
    // Close modal on outside click
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            closeModal(loginModal);
        }
        if (e.target === signupModal) {
            closeModal(signupModal);
        }
    });
    
    // Modal helper functions
    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Clear form messages when closing
        const formMessage = modal.querySelector('.form-message');
        if (formMessage) {
            formMessage.style.display = 'none';
            formMessage.className = 'form-message';
        }
    }
}

// ===== Form Validation & Handling =====
function initForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const contactForm = document.getElementById('contactForm');
    
    // Login form
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleLogin(this);
    });
    
    // Signup form
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSignup(this);
    });
    
    // Contact form
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContact(this);
    });
    
    // Password strength indicator
    const signupPassword = document.getElementById('signupPassword');
    signupPassword.addEventListener('input', function() {
        checkPasswordStrength(this.value);
    });
}

// Handle login
function handleLogin(form) {
    const email = form.querySelector('#loginEmail').value;
    const password = form.querySelector('#loginPassword').value;
    const messageEl = document.getElementById('loginFormMessage');
    
    // Clear previous messages
    messageEl.style.display = 'none';
    messageEl.className = 'form-message';
    
    // Validate
    if (!validateEmail(email)) {
        showFormMessage(messageEl, 'Please enter a valid email address.', 'error');
        return;
    }
    
    if (password.length < 8) {
        showFormMessage(messageEl, 'Password must be at least 8 characters.', 'error');
        return;
    }
    
    // Simulate authentication (in production, this would be an API call)
    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('innerlight_users') || '[]');
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showFormMessage(messageEl, 'No account found with this email. Please sign up.', 'error');
        return;
    }
    
    // In production, you'd hash and compare passwords properly
    if (user.password !== hashPassword(password)) {
        showFormMessage(messageEl, 'Incorrect password. Please try again.', 'error');
        return;
    }
    
    // Success
    showFormMessage(messageEl, 'Welcome back! Redirecting...', 'success');
    
    // Store logged in user
    localStorage.setItem('innerlight_current_user', JSON.stringify(user));
    
    // Redirect after delay
    setTimeout(() => {
        const loginModal = document.getElementById('loginModal');
        loginModal.classList.remove('active');
        document.body.style.overflow = '';
        form.reset();
        
        // Update UI for logged in user
        updateAuthUI(user);
    }, 1500);
}

// Handle signup
function handleSignup(form) {
    const name = form.querySelector('#signupName').value;
    const email = form.querySelector('#signupEmail').value;
    const password = form.querySelector('#signupPassword').value;
    const confirmPassword = form.querySelector('#signupConfirmPassword').value;
    const terms = form.querySelector('input[name="terms"]').checked;
    const messageEl = document.getElementById('signupFormMessage');
    
    // Clear previous messages
    messageEl.style.display = 'none';
    messageEl.className = 'form-message';
    
    // Validate
    if (name.trim().length < 2) {
        showFormMessage(messageEl, 'Please enter your full name.', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showFormMessage(messageEl, 'Please enter a valid email address.', 'error');
        return;
    }
    
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        showFormMessage(messageEl, passwordValidation.message, 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showFormMessage(messageEl, 'Passwords do not match.', 'error');
        return;
    }
    
    if (!terms) {
        showFormMessage(messageEl, 'Please accept the Terms of Service and Privacy Policy.', 'error');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('innerlight_users') || '[]');
    if (users.some(u => u.email === email)) {
        showFormMessage(messageEl, 'An account with this email already exists. Please log in.', 'error');
        return;
    }
    
    // Create new user (in production, this would be an API call)
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: hashPassword(password), // In production, use proper backend hashing
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('innerlight_users', JSON.stringify(users));
    localStorage.setItem('innerlight_current_user', JSON.stringify(newUser));
    
    // Success
    showFormMessage(messageEl, 'Account created successfully! Welcome to InnerLight.', 'success');
    
    // Redirect after delay
    setTimeout(() => {
        const signupModal = document.getElementById('signupModal');
        signupModal.classList.remove('active');
        document.body.style.overflow = '';
        form.reset();
        
        // Update UI for logged in user
        updateAuthUI(newUser);
    }, 1500);
}

// Handle contact form
function handleContact(form) {
    const name = form.querySelector('#contactName').value;
    const email = form.querySelector('#contactEmail').value;
    const message = form.querySelector('#contactMessage').value;
    const privacy = form.querySelector('input[name="privacy"]').checked;
    const messageEl = document.getElementById('contactFormMessage');
    
    // Clear previous messages
    messageEl.style.display = 'none';
    messageEl.className = 'form-message';
    
    // Validate
    if (name.trim().length < 2) {
        showFormMessage(messageEl, 'Please enter your name.', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showFormMessage(messageEl, 'Please enter a valid email address.', 'error');
        return;
    }
    
    if (message.trim().length < 10) {
        showFormMessage(messageEl, 'Please enter a message (at least 10 characters).', 'error');
        return;
    }
    
    if (!privacy) {
        showFormMessage(messageEl, 'Please acknowledge the privacy policy.', 'error');
        return;
    }
    
    // Simulate sending (in production, this would be an API call)
    showFormMessage(messageEl, 'Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
    
    // Reset form after delay
    setTimeout(() => {
        form.reset();
        messageEl.style.display = 'none';
    }, 5000);
}

// ===== Validation Helper Functions =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long.' };
    }
    
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one uppercase letter.' };
    }
    
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one lowercase letter.' };
    }
    
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one number.' };
    }
    
    return { valid: true, message: '' };
}

function checkPasswordStrength(password) {
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (!password) {
        strengthBar.className = 'strength-bar';
        strengthText.textContent = '';
        return;
    }
    
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    if (strength <= 2) {
        strengthBar.className = 'strength-bar weak';
        strengthText.textContent = 'Weak password';
    } else if (strength <= 4) {
        strengthBar.className = 'strength-bar medium';
        strengthText.textContent = 'Medium strength';
    } else {
        strengthBar.className = 'strength-bar strong';
        strengthText.textContent = 'Strong password';
    }
}

// Simple hash function (in production, use bcrypt on backend)
function hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString();
}

// Show form message
function showFormMessage(element, message, type) {
    element.textContent = message;
    element.className = `form-message ${type}`;
    element.style.display = 'block';
}

// Update UI for logged in user
function updateAuthUI(user) {
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
            <svg id="sunIcon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="4" fill="currentColor"/>
                <path d="M10 1V3M10 17V19M19 10H17M3 10H1M16.364 3.636L14.95 5.05M5.05 14.95L3.636 16.364M16.364 16.364L14.95 14.95M5.05 5.05L3.636 3.636" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <svg id="moonIcon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: none;">
                <path d="M17 10.5C16.1 14.8 12.4 18 8 18C3.6 18 0 14.4 0 10C0 5.6 3.2 1.9 7.5 1C6.6 2.1 6 3.5 6 5C6 8.3 8.7 11 12 11C13.5 11 14.9 10.4 16 9.5C16.6 9.8 16.8 10.1 17 10.5Z" fill="currentColor"/>
            </svg>
        </button>
        <span style="color: var(--sage-primary); font-weight: 600;">Welcome, ${user.name.split(' ')[0]}</span>
        <button class="btn-secondary" id="logoutBtn">Log Out</button>
    `;
    
    // Show dashboard links
    const dashboardLink = document.getElementById('dashboardLink');
    const footerDashboardLink = document.getElementById('footerDashboardLink');
    if (dashboardLink) {
        dashboardLink.style.display = 'block';
    }
    if (footerDashboardLink) {
        footerDashboardLink.style.display = 'block';
    }
    
    // Update dashboard user name
    const dashboardUserName = document.getElementById('dashboardUserName');
    if (dashboardUserName) {
        dashboardUserName.textContent = user.name;
    }
    
    // Re-initialize theme toggle after updating auth buttons
    initThemeToggle();
    
    // Add logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('innerlight_current_user');
        location.reload();
    });
}

// Check if user is logged in on page load
(function checkLoginStatus() {
    const currentUser = localStorage.getItem('innerlight_current_user');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        updateAuthUI(user);
    }
})();

// ===== Password Toggle =====
function initPasswordToggles() {
    const toggles = document.querySelectorAll('.password-toggle');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            
            if (input.type === 'password') {
                input.type = 'text';
                this.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 2L18 18M8.5 8.5C8.18273 8.81727 8 9.24365 8 9.7C8 10.7046 8.89543 11.5 10 11.5C10.5564 11.5 11.0827 11.3173 11.4 11M10 4C5 4 2 10 2 10C2 10 3 12.5 5.5 14.5M10 16C15 16 18 10 18 10C18 10 17 7.5 14.5 5.5" stroke="currentColor" stroke-width="2"/>
                    </svg>
                `;
            } else {
                input.type = 'password';
                this.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 4C5 4 2 10 2 10C2 10 5 16 10 16C15 16 18 10 18 10C18 10 15 4 10 4Z" stroke="currentColor" stroke-width="2"/>
                        <circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                    </svg>
                `;
            }
        });
    });
}

// ===== FAQ Accordion =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ===== Blog Category Filtering =====
function initBlogFiltering() {
    const categoryTags = document.querySelectorAll('.category-tag');
    const blogCards = document.querySelectorAll('.blog-card');
    
    categoryTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');
            
            // Remove active class from all tags
            categoryTags.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tag
            this.classList.add('active');
            
            // Filter blog cards
            blogCards.forEach(card => {
                const cardCategories = card.getAttribute('data-categories');
                
                if (selectedCategory === 'all' || cardCategories.includes(selectedCategory)) {
                    card.style.display = 'block';
                    // Add fade-in animation
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ===== Blog Post Modal =====
function initBlogPosts() {
    const blogModal = document.getElementById('blogModal');
    const closeBlogPost = document.getElementById('closeBlogPost');
    const blogPostContent = document.getElementById('blogPostContent');
    const readMoreLinks = document.querySelectorAll('.read-more');
    
    // Blog post data
    const blogPosts = {
        'mindfulness-practices': {
            title: '5 Simple Mindfulness Practices for Busy Lives',
            image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=400&fit=crop',
            date: 'January 15, 2026',
            readTime: '5 min read',
            content: `
                <h2>Finding Peace in the Chaos</h2>
                <p>In our fast-paced world, finding time for mindfulness can feel like just another item on an endless to-do list. But what if I told you that mindfulness doesn't require hours of meditation or a complete lifestyle overhaul?</p>
                
                <p>Here are five simple practices you can integrate into your daily routine, even when time feels scarce.</p>
                
                <h2>1. The Morning Minute</h2>
                <p>Before reaching for your phone, take just one minute to notice your breath. Feel your chest rise and fall. Notice the temperature of the air. This simple practice sets a mindful tone for the day ahead.</p>
                
                <blockquote>"You don't have to see the whole staircase, just take the first step." - Martin Luther King Jr.</blockquote>
                
                <h2>2. Mindful Transitions</h2>
                <p>Use transitions between activities as mindfulness moments. Before starting a new task, take three conscious breaths. When you get in your car, pause before turning the key. These micro-moments add up.</p>
                
                <h2>3. The Five Senses Check-In</h2>
                <p>Throughout your day, pause and notice:</p>
                <ul>
                    <li>5 things you can see</li>
                    <li>4 things you can touch</li>
                    <li>3 things you can hear</li>
                    <li>2 things you can smell</li>
                    <li>1 thing you can taste</li>
                </ul>
                <p>This grounds you in the present moment and pulls you out of anxious thoughts about past or future.</p>
                
                <h2>4. Mindful Eating</h2>
                <p>Choose one meal or snack per day to eat without screens. Notice colors, textures, and flavors. Chew slowly. This practice not only cultivates mindfulness but also improves digestion and satisfaction.</p>
                
                <h2>5. Evening Gratitude</h2>
                <p>Before bed, mentally list three things you're grateful for from the day. They can be as simple as a warm cup of coffee or a smile from a stranger. This practice rewires your brain to notice positive moments.</p>
                
                <h2>Remember</h2>
                <p>Mindfulness isn't about perfection. Some days you'll remember these practices, other days you won't. That's okay. The goal isn't to add more pressure to your life—it's to find small pockets of peace within it.</p>
                
                <p>Start with one practice that resonates with you. Once it becomes natural, add another. Before you know it, mindfulness will be woven into the fabric of your daily life.</p>
            `
        },
        'understanding-anxiety': {
            title: 'Understanding Anxiety: What Your Body Is Trying to Tell You',
            image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&h=400&fit=crop',
            date: 'January 8, 2026',
            readTime: '7 min read',
            content: `
                <h2>Anxiety as a Messenger</h2>
                <p>Anxiety often feels like an enemy—something to fight, suppress, or eliminate. But what if we looked at it differently? What if anxiety is actually trying to help you?</p>
                
                <p>Our bodies are incredibly sophisticated alarm systems designed to keep us safe. Anxiety is your nervous system's way of saying, "Hey, pay attention to this." The problem isn't the alarm itself—it's that in modern life, our alarms often go off when there's no real danger.</p>
                
                <h2>The Science Behind the Symptoms</h2>
                <p>When you experience anxiety, your body activates its fight-or-flight response. This includes:</p>
                <ul>
                    <li>Increased heart rate (pumping blood to your muscles for action)</li>
                    <li>Rapid breathing (getting more oxygen)</li>
                    <li>Muscle tension (preparing to run or fight)</li>
                    <li>Digestive changes (redirecting energy from non-essential functions)</li>
                    <li>Heightened awareness (scanning for threats)</li>
                </ul>
                
                <p>These responses made perfect sense when our ancestors faced physical dangers. Today, they're triggered by emails, deadlines, and social situations.</p>
                
                <h2>Listening to Your Anxiety</h2>
                <p>Instead of trying to silence anxiety, try asking it questions:</p>
                
                <h3>What are you trying to protect me from?</h3>
                <p>Sometimes anxiety points to legitimate concerns that need addressing. Maybe you're overcommitted, in an unhealthy relationship, or ignoring important needs.</p>
                
                <h3>What do you need right now?</h3>
                <p>Often, anxiety is asking for:</p>
                <ul>
                    <li>More rest and recovery</li>
                    <li>Better boundaries</li>
                    <li>Connection with others</li>
                    <li>Processing of difficult emotions</li>
                    <li>Physical movement or release</li>
                </ul>
                
                <h2>Building a New Relationship</h2>
                <p>Here's a practice for when anxiety arises:</p>
                
                <ol>
                    <li><strong>Notice and name it:</strong> "I'm feeling anxious right now."</li>
                    <li><strong>Thank it:</strong> "Thank you for trying to protect me."</li>
                    <li><strong>Assess the actual threat:</strong> "Am I in real danger right now?"</li>
                    <li><strong>Respond with compassion:</strong> "What do I need to feel safer?"</li>
                </ol>
                
                <blockquote>"Between stimulus and response there is a space. In that space is our power to choose our response." - Viktor Frankl</blockquote>
                
                <h2>When to Seek Help</h2>
                <p>While anxiety is a normal human experience, it becomes a problem when it:</p>
                <ul>
                    <li>Interferes with daily activities</li>
                    <li>Causes significant distress</li>
                    <li>Leads to avoidance of important situations</li>
                    <li>Persists despite self-help efforts</li>
                </ul>
                
                <p>If this describes your experience, reaching out to a therapist isn't a sign of weakness—it's a sign of wisdom. You don't have to navigate this alone.</p>
            `
        }
    };
    
    // Handle read more clicks
    readMoreLinks.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Get post key based on index (simplified - in production, use data attributes)
            const postKeys = Object.keys(blogPosts);
            const postKey = postKeys[index % postKeys.length];
            const post = blogPosts[postKey];
            
            if (post) {
                showBlogPost(post);
            }
        });
    });
    
    // Close blog post modal
    closeBlogPost.addEventListener('click', function() {
        blogModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close on outside click
    blogModal.addEventListener('click', function(e) {
        if (e.target === blogModal) {
            blogModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    function showBlogPost(post) {
        blogPostContent.innerHTML = `
            <div class="blog-post-image" style="background-image: url('${post.image}');"></div>
            <div class="blog-post-header">
                <div class="blog-post-meta">
                    <span>${post.date}</span>
                    <span>•</span>
                    <span>${post.readTime}</span>
                </div>
                <h1>${post.title}</h1>
            </div>
            <div class="blog-post-content">
                ${post.content}
            </div>
        `;
        
        blogModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        blogModal.scrollTop = 0;
    }
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Don't prevent default for modal triggers
        if (href === '#login' || href === '#signup') {
            return;
        }
        
        // Don't prevent default for page navigation
        if (this.classList.contains('nav-link') || this.hasAttribute('data-page')) {
            return;
        }
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Add scroll effect to navbar =====
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
    
    lastScroll = currentScroll;
});

// ===== Form Input Animation =====
const formInputs = document.querySelectorAll('input, textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ===== Console Message =====
console.log('%cInnerLight Therapy', 'color: #8B9D83; font-size: 24px; font-weight: bold;');
console.log('%cYou don\'t have to navigate this alone.', 'color: #5A6F6A; font-size: 14px;');
console.log('%cNote: This is a demo website. All authentication is simulated using localStorage.', 'color: #D4A86A; font-size: 12px;');