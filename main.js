// Affiliate Marketing Website - Main JavaScript
// Ramadhan Omar - Professional Affiliate Marketing Hub

// Global variables
let currentPage = 1;
const postsPerPage = 6;
let allBlogPosts = [];
let filteredPosts = [];

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeNewsletter();
    initializeContactForm();
    initializeBlogSystem();
    initializeScrollEffects();
    initializeTestimonialCarousel();
    initializeCookieNotice();
    initializeSearchFunctionality();
});

// Animation initialization
function initializeAnimations() {
    // Hero text animation
    if (document.querySelector('.hero-title')) {
        anime({
            targets: '.hero-title .char',
            translateY: [100, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 1200,
            delay: (el, i) => 100 + 30 * i
        });
    }

    // Card hover animations
    const cards = document.querySelectorAll('.tool-card, .blog-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                scale: 1.05,
                rotateY: 5,
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });

        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                scale: 1,
                rotateY: 0,
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active nav highlighting
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });
}

// Newsletter system
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterPopup = document.querySelector('.newsletter-popup');
    const closePopup = document.querySelector('.close-popup');
    
    // Sticky newsletter bar
    const newsletterBar = document.querySelector('.newsletter-bar');
    if (newsletterBar) {
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop > lastScrollTop && scrollTop > 300) {
                newsletterBar.classList.add('visible');
            } else {
                newsletterBar.classList.remove('visible');
            }
            lastScrollTop = scrollTop;
        });
    }

    // Exit intent popup
    let exitIntentShown = false;
    document.addEventListener('mouseleave', (e) => {
        if (!exitIntentShown && e.clientY <= 0) {
            exitIntentShown = true;
            if (newsletterPopup) {
                newsletterPopup.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
    });

    // Close popup
    if (closePopup) {
        closePopup.addEventListener('click', () => {
            newsletterPopup.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Form submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate form submission
    submitBtn.textContent = 'Subscribing...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification('Successfully subscribed! Check your email for the free checklist.', 'success');
        e.target.reset();
        submitBtn.textContent = 'Subscribe';
        submitBtn.disabled = false;
        
        // Close popup if open
        const popup = document.querySelector('.newsletter-popup');
        if (popup && popup.classList.contains('active')) {
            popup.classList.remove('active');
            document.body.style.overflow = '';
        }
    }, 1500);
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Email copy functionality
    const emailLink = document.querySelector('.email-copy');
    if (emailLink) {
        emailLink.addEventListener('click', (e) => {
            e.preventDefault();
            copyToClipboard('ramzaomar100@gmail.com');
            showNotification('Email address copied to clipboard!', 'success');
        });
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const submitBtn = e.target.querySelector('button[type="submit"]');

    // Validate form
    if (!data.name || !data.email || !data.message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (!isValidEmail(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate form submission
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        e.target.reset();
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
    }, 2000);
}

// Blog system functionality
function initializeBlogSystem() {
    // Initialize blog posts data
    allBlogPosts = [
        {
            title: 'Shopify Affiliate Program Review 2024',
            slug: 'shopify-review',
            excerpt: 'Complete analysis of Shopify\'s affiliate program, commission structure, and earning potential for marketers.',
            category: 'eCommerce',
            tags: ['shopify', 'ecommerce', 'affiliate-program'],
            date: '2024-11-15',
            readTime: '8 min read',
            image: 'resources/shopify-review.jpg',
            views: 1250
        },
        {
            title: 'Elementor Pro Guide for Freelancers',
            slug: 'elementor-guide',
            excerpt: 'How freelancers can leverage Elementor Pro to build stunning websites and earn affiliate commissions.',
            category: 'Web Design',
            tags: ['elementor', 'wordpress', 'freelancing'],
            date: '2024-11-12',
            readTime: '6 min read',
            image: 'resources/elementor-guide.jpg',
            views: 890
        },
        {
            title: 'Skillshare Affiliate Program Tutorial',
            slug: 'skillshare-tutorial',
            excerpt: 'Step-by-step guide to maximizing earnings with Skillshare\'s affiliate program for creative professionals.',
            category: 'Education',
            tags: ['skillshare', 'education', 'tutorial'],
            date: '2024-11-10',
            readTime: '7 min read',
            image: 'resources/skillshare-tutorial.jpg',
            views: 675
        },
        {
            title: 'ClickFunnels Marketing Guide',
            slug: 'clickfunnels-guide',
            excerpt: 'Master sales funnel creation with ClickFunnels and boost your affiliate marketing conversions.',
            category: 'Marketing',
            tags: ['clickfunnels', 'sales-funnels', 'marketing'],
            date: '2024-11-08',
            readTime: '10 min read',
            image: 'resources/clickfunnels-guide.jpg',
            views: 1100
        },
        {
            title: 'Semrush SEO Tools Review',
            slug: 'semrush-review',
            excerpt: 'In-depth review of Semrush affiliate program and how to promote SEO tools effectively.',
            category: 'SEO',
            tags: ['semrush', 'seo', 'tools'],
            date: '2024-11-05',
            readTime: '9 min read',
            image: 'resources/semrush-review.jpg',
            views: 920
        },
        {
            title: 'ConvertKit for Content Creators',
            slug: 'convertkit-review',
            excerpt: 'Why ConvertKit is the perfect email marketing tool for creators and how to earn recurring commissions.',
            category: 'Email Marketing',
            tags: ['convertkit', 'email-marketing', 'creators'],
            date: '2024-11-03',
            readTime: '5 min read',
            image: 'resources/convertkit-review.jpg',
            views: 780
        },
        {
            title: 'Canva Pro Benefits for Marketers',
            slug: 'canva-tutorial',
            excerpt: 'Unlock the full potential of Canva Pro and learn how to promote it to design professionals.',
            category: 'Design',
            tags: ['canva', 'design', 'marketing'],
            date: '2024-11-01',
            readTime: '6 min read',
            image: 'resources/canva-tutorial.jpg',
            views: 1350
        },
        {
            title: 'Best Affiliate Tools for 2024',
            slug: 'best-tools-2024',
            excerpt: 'Comprehensive comparison of the top affiliate marketing tools and programs for maximum earnings.',
            category: 'Tools',
            tags: ['tools', 'comparison', '2024'],
            date: '2024-10-28',
            readTime: '12 min read',
            image: 'resources/best-tools-2024.jpg',
            views: 1580
        }
    ];

    filteredPosts = [...allBlogPosts];
    
    // Initialize blog functionality if on blog page
    if (document.querySelector('.blog-container')) {
        renderBlogPosts();
        initializeBlogFilters();
        initializePopularPosts();
    }
}

function renderBlogPosts() {
    const container = document.querySelector('.blog-posts-grid');
    if (!container) return;

    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToShow = filteredPosts.slice(startIndex, endIndex);

    container.innerHTML = postsToShow.map(post => `
        <article class="blog-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div class="relative">
                <img src="${post.image}" alt="${post.title}" class="w-full h-48 object-cover">
                <div class="absolute top-4 left-4">
                    <span class="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ${post.category}
                    </span>
                </div>
            </div>
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    <a href="blog-posts/${post.slug}.html" class="hover:text-blue-600 transition-colors">
                        ${post.title}
                    </a>
                </h3>
                <p class="text-gray-600 mb-4 line-clamp-3">${post.excerpt}</p>
                <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>${post.date}</span>
                    <span>${post.readTime}</span>
                    <span>${post.views} views</span>
                </div>
                <div class="flex flex-wrap gap-2 mb-4">
                    ${post.tags.map(tag => `
                        <span class="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            ${tag}
                        </span>
                    `).join('')}
                </div>
                <a href="blog-posts/${post.slug}.html" class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                    Read More
                    <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                </a>
            </div>
        </article>
    `).join('');

    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
    const paginationContainer = document.querySelector('.pagination');
    
    if (!paginationContainer || totalPages <= 1) return;

    let paginationHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        paginationHTML += `
            <button onclick="changePage(${currentPage - 1})" class="px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                Previous
            </button>
        `;
    }

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            paginationHTML += `
                <span class="px-4 py-2 bg-blue-600 text-white rounded-md">
                    ${i}
                </span>
            `;
        } else {
            paginationHTML += `
                <button onclick="changePage(${i})" class="px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                    ${i}
                </button>
            `;
        }
    }

    // Next button
    if (currentPage < totalPages) {
        paginationHTML += `
            <button onclick="changePage(${currentPage + 1})" class="px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                Next
            </button>
        `;
    }

    paginationContainer.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    renderBlogPosts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initializeBlogFilters() {
    const categoryFilter = document.querySelector('.category-filter');
    const tagFilters = document.querySelectorAll('.tag-filter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterPosts);
    }
    
    tagFilters.forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            const tagValue = e.target.dataset.tag;
            filterPostsByTag(tagValue);
        });
    });
}

function filterPosts() {
    const categoryFilter = document.querySelector('.category-filter');
    const selectedCategory = categoryFilter ? categoryFilter.value : '';
    
    filteredPosts = selectedCategory 
        ? allBlogPosts.filter(post => post.category === selectedCategory)
        : [...allBlogPosts];
    
    currentPage = 1;
    renderBlogPosts();
}

function filterPostsByTag(tag) {
    filteredPosts = allBlogPosts.filter(post => 
        post.tags.includes(tag)
    );
    currentPage = 1;
    renderBlogPosts();
}

function initializePopularPosts() {
    const popularContainer = document.querySelector('.popular-posts');
    if (!popularContainer) return;

    const popularPosts = [...allBlogPosts]
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);

    popularContainer.innerHTML = popularPosts.map(post => `
        <div class="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <img src="${post.image}" alt="${post.title}" class="w-12 h-12 object-cover rounded">
            <div class="flex-1">
                <h4 class="text-sm font-medium text-gray-900 line-clamp-2">
                    <a href="blog-posts/${post.slug}.html">${post.title}</a>
                </h4>
                <span class="text-xs text-gray-500">${post.views} views</span>
            </div>
        </div>
    `).join('');
}

// Search functionality
function initializeSearchFunctionality() {
    const searchInput = document.querySelector('.blog-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    if (searchTerm === '') {
        filteredPosts = [...allBlogPosts];
    } else {
        filteredPosts = allBlogPosts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }
    
    currentPage = 1;
    renderBlogPosts();
}

// Scroll effects
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Counter animation for statistics
                if (entry.target.classList.contains('counter')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal, .counter').forEach(el => {
        observer.observe(el);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Testimonial carousel
function initializeTestimonialCarousel() {
    const testimonialContainer = document.querySelector('.testimonial-carousel');
    if (!testimonialContainer) return;

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Freelance Designer',
            content: 'Affiliate Mastery Hub\'s insights helped me increase my monthly income by 300%. The strategies are practical and effective.',
            rating: 5,
            avatar: 'resources/avatar1.jpg'
        },
        {
            name: 'Mike Chen',
            role: 'Digital Marketer',
            content: 'The tool recommendations and tutorials on Affiliate Mastery Hub are gold. I\'ve implemented several strategies that are now generating passive income.',
            rating: 5,
            avatar: 'resources/avatar2.jpg'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Content Creator',
            content: 'As a beginner in affiliate marketing, Affiliate Mastery Hub has been my go-to resource. The step-by-step guides are incredibly helpful.',
            rating: 5,
            avatar: 'resources/avatar3.jpg'
        }
    ];

    let currentTestimonial = 0;

    function renderTestimonial() {
        const testimonial = testimonials[currentTestimonial];
        testimonialContainer.innerHTML = `
            <div class="testimonial-card bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
                <div class="flex items-center mb-4">
                    <div class="flex text-yellow-400">
                        ${Array(testimonial.rating).fill('★').join('')}
                    </div>
                </div>
                <p class="text-gray-700 text-lg mb-6 italic">"${testimonial.content}"</p>
                <div class="flex items-center">
                    <div class="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
                    <div>
                        <h4 class="font-bold text-gray-900">${testimonial.name}</h4>
                        <p class="text-gray-600">${testimonial.role}</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderTestimonial();

    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        
        anime({
            targets: '.testimonial-card',
            opacity: [1, 0],
            duration: 300,
            complete: () => {
                renderTestimonial();
                anime({
                    targets: '.testimonial-card',
                    opacity: [0, 1],
                    duration: 300
                });
            }
        });
    }, 5000);
}

// Cookie notice
function initializeCookieNotice() {
    const cookieNotice = document.querySelector('.cookie-notice');
    const acceptCookies = document.querySelector('.accept-cookies');
    
    if (!localStorage.getItem('cookiesAccepted') && cookieNotice) {
        setTimeout(() => {
            cookieNotice.classList.add('active');
        }, 2000);
    }

    if (acceptCookies) {
        acceptCookies.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            cookieNotice.classList.remove('active');
        });
    }
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type} fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
    notification.innerHTML = `
        <div class="flex items-center">
            <div class="flex-shrink-0">
                ${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
            </div>
            <div class="ml-3">
                <p class="text-sm font-medium">${message}</p>
            </div>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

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

// Affiliate link tracking (simulated)
function trackAffiliateClick(program, element) {
    // Simulate click tracking
    console.log(`Affiliate click tracked: ${program}`);
    
    // Add visual feedback
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 150);
    
    // Show notification
    showNotification(`Opening ${program} affiliate link...`, 'info');
}

// Table of contents for blog posts
function generateTableOfContents() {
    const headings = document.querySelectorAll('h2, h3');
    const tocContainer = document.querySelector('.table-of-contents');
    
    if (!tocContainer || headings.length === 0) return;

    let tocHTML = '<ul class="space-y-2">';
    
    headings.forEach((heading, index) => {
        const id = `heading-${index}`;
        heading.id = id;
        
        const level = heading.tagName.toLowerCase();
        const indent = level === 'h3' ? 'ml-4' : '';
        
        tocHTML += `
            <li class="${indent}">
                <a href="#${id}" class="text-blue-600 hover:text-blue-800 text-sm hover:underline">
                    ${heading.textContent}
                </a>
            </li>
        `;
    });
    
    tocHTML += '</ul>';
    tocContainer.innerHTML = tocHTML;
}

// Social sharing functionality
function shareOnSocial(platform, url, title) {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    
    const shareUrls = {
        twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
}

// Initialize table of contents on blog posts
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.blog-post-content')) {
        generateTableOfContents();
    }
});