// Course data
const courses = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        instructor: "Dr. Angela Yu",
        category: "web-development",
        price: 99.99,
        originalPrice: 199.99,
        rating: 4.8,
        students: 12500,
        duration: "52 hours",
        level: "beginner",
        description: "Learn web development from scratch. This comprehensive course covers HTML, CSS, JavaScript, React, Node.js, and more. Perfect for beginners who want to become full-stack developers.",
        image: "web-dev",
        curriculum: [
            { title: "Introduction to Web Development", lessons: 5 },
            { title: "HTML Fundamentals", lessons: 8 },
            { title: "CSS Styling & Layout", lessons: 12 },
            { title: "JavaScript Basics", lessons: 15 },
            { title: "React Framework", lessons: 20 },
            { title: "Node.js & Express", lessons: 18 },
            { title: "Database Integration", lessons: 10 },
            { title: "Deployment & DevOps", lessons: 8 }
        ],
        reviews: [
            { name: "John Smith", rating: 5, comment: "Amazing course! Everything was explained clearly." },
            { name: "Sarah Johnson", rating: 5, comment: "Best web development course I've ever taken." },
            { name: "Mike Wilson", rating: 4, comment: "Great content, very comprehensive." }
        ]
    },
    {
        id: 2,
        title: "Data Science and Machine Learning",
        instructor: "Andrew Ng",
        category: "data-science",
        price: 129.99,
        originalPrice: 249.99,
        rating: 4.9,
        students: 8900,
        duration: "48 hours",
        level: "intermediate",
        description: "Master data science concepts and machine learning algorithms. Learn Python, pandas, scikit-learn, TensorFlow, and more. Build real-world projects.",
        image: "data-science",
        curriculum: [
            { title: "Python for Data Science", lessons: 10 },
            { title: "Data Analysis with Pandas", lessons: 12 },
            { title: "Data Visualization", lessons: 8 },
            { title: "Machine Learning Fundamentals", lessons: 15 },
            { title: "Deep Learning with TensorFlow", lessons: 18 },
            { title: "Natural Language Processing", lessons: 12 },
            { title: "Computer Vision", lessons: 10 },
            { title: "Capstone Project", lessons: 8 }
        ],
        reviews: [
            { name: "Emily Chen", rating: 5, comment: "Excellent course for data science." },
            { name: "David Brown", rating: 5, comment: "Andrew Ng is an amazing instructor." }
        ]
    },
    {
        id: 3,
        title: "iOS App Development with Swift",
        instructor: "Angela Yu",
        category: "mobile-development",
        price: 89.99,
        originalPrice: 179.99,
        rating: 4.7,
        students: 6700,
        duration: "44 hours",
        level: "beginner",
        description: "Build iOS apps from scratch using Swift and SwiftUI. Learn app architecture, UI design, and publish your apps to the App Store.",
        image: "ios-dev",
        curriculum: [
            { title: "Swift Fundamentals", lessons: 12 },
            { title: "SwiftUI Basics", lessons: 10 },
            { title: "App Architecture", lessons: 8 },
            { title: "UI/UX Design", lessons: 12 },
            { title: "Networking & APIs", lessons: 10 },
            { title: "Core Data", lessons: 8 },
            { title: "App Store Deployment", lessons: 6 },
            { title: "Advanced iOS Features", lessons: 12 }
        ],
        reviews: [
            { name: "Tom Davis", rating: 5, comment: "Great iOS development course!" },
            { name: "Lisa Wang", rating: 4, comment: "Very comprehensive and well-structured." }
        ]
    },
    {
        id: 4,
        title: "UI/UX Design Masterclass",
        instructor: "Gary Simon",
        category: "design",
        price: 79.99,
        originalPrice: 159.99,
        rating: 4.6,
        students: 5400,
        duration: "36 hours",
        level: "beginner",
        description: "Learn UI/UX design principles and tools. Master Figma, design thinking, user research, and create stunning interfaces.",
        image: "ui-ux",
        curriculum: [
            { title: "Design Fundamentals", lessons: 8 },
            { title: "User Research", lessons: 6 },
            { title: "Wireframing", lessons: 8 },
            { title: "Figma Mastery", lessons: 12 },
            { title: "Prototyping", lessons: 10 },
            { title: "Design Systems", lessons: 8 },
            { title: "Portfolio Building", lessons: 6 },
            { title: "Career in Design", lessons: 4 }
        ],
        reviews: [
            { name: "Amy Lee", rating: 5, comment: "Perfect for beginners in design." },
            { name: "Chris Martin", rating: 4, comment: "Great practical projects." }
        ]
    },
    {
        id: 5,
        title: "Digital Marketing Complete Guide",
        instructor: "Neil Patel",
        category: "marketing",
        price: 69.99,
        originalPrice: 139.99,
        rating: 4.5,
        students: 9200,
        duration: "32 hours",
        level: "beginner",
        description: "Master digital marketing strategies including SEO, social media marketing, content marketing, email marketing, and analytics.",
        image: "marketing",
        curriculum: [
            { title: "Marketing Fundamentals", lessons: 6 },
            { title: "SEO Mastery", lessons: 10 },
            { title: "Social Media Marketing", lessons: 12 },
            { title: "Content Marketing", lessons: 8 },
            { title: "Email Marketing", lessons: 8 },
            { title: "Paid Advertising", lessons: 10 },
            { title: "Analytics & Reporting", lessons: 6 },
            { title: "Marketing Strategy", lessons: 8 }
        ],
        reviews: [
            { name: "Rachel Green", rating: 5, comment: "Comprehensive marketing course." },
            { name: "Mark Taylor", rating: 4, comment: "Very practical and actionable." }
        ]
    },
    {
        id: 6,
        title: "Business Strategy & Management",
        instructor: "Michael Porter",
        category: "business",
        price: 149.99,
        originalPrice: 299.99,
        rating: 4.8,
        students: 4500,
        duration: "40 hours",
        level: "intermediate",
        description: "Learn business strategy, management principles, leadership skills, and how to build successful companies in the modern economy.",
        image: "business",
        curriculum: [
            { title: "Strategic Thinking", lessons: 8 },
            { title: "Market Analysis", lessons: 10 },
            { title: "Competitive Strategy", lessons: 12 },
            { title: "Leadership Skills", lessons: 10 },
            { title: "Financial Management", lessons: 12 },
            { title: "Operations Management", lessons: 8 },
            { title: "Innovation & Growth", lessons: 10 },
            { title: "Case Studies", lessons: 12 }
        ],
        reviews: [
            { name: "James Wilson", rating: 5, comment: "Excellent business strategy course." },
            { name: "Jennifer Brown", rating: 5, comment: "Very insightful and practical." }
        ]
    },
    {
        id: 7,
        title: "Android Development with Kotlin",
        instructor: " Philipp Lackner",
        category: "mobile-development",
        price: 94.99,
        originalPrice: 189.99,
        rating: 4.7,
        students: 5800,
        duration: "46 hours",
        level: "intermediate",
        description: "Build Android apps using Kotlin and Jetpack Compose. Learn modern Android development, architecture patterns, and publish to Play Store.",
        image: "android-dev",
        curriculum: [
            { title: "Kotlin Fundamentals", lessons: 10 },
            { title: "Android Basics", lessons: 12 },
            { title: "Jetpack Compose", lessons: 14 },
            { title: "Architecture Patterns", lessons: 10 },
            { title: "Networking & APIs", lessons: 10 },
            { title: "Room Database", lessons: 8 },
            { title: "Testing", lessons: 8 },
            { title: "Play Store Deployment", lessons: 6 }
        ],
        reviews: [
            { name: "Alex Turner", rating: 5, comment: "Best Android course available." },
            { name: "Maria Garcia", rating: 4, comment: "Great content and explanations." }
        ]
    },
    {
        id: 8,
        title: "Advanced React & Redux",
        instructor: "Stephen Grider",
        category: "web-development",
        price: 109.99,
        originalPrice: 219.99,
        rating: 4.9,
        students: 7200,
        duration: "38 hours",
        level: "advanced",
        description: "Master advanced React concepts, Redux state management, performance optimization, and build complex applications.",
        image: "react-advanced",
        curriculum: [
            { title: "Advanced React Patterns", lessons: 10 },
            { title: "Redux Fundamentals", lessons: 12 },
            { title: "React Router", lessons: 8 },
            { title: "Hooks Deep Dive", lessons: 10 },
            { title: "Performance Optimization", lessons: 8 },
            { title: "Testing React Apps", lessons: 10 },
            { title: "TypeScript with React", lessons: 10 },
            { title: "Real-world Projects", lessons: 12 }
        ],
        reviews: [
            { name: "Kevin Lee", rating: 5, comment: "Advanced concepts explained perfectly." },
            { name: "Sophie Martin", rating: 5, comment: "Transformed my React skills." }
        ]
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status
    checkAuthStatus();
    
    // Update cart count
    updateCartCount();
    
    // Load featured courses on home page
    if (document.getElementById('featured-courses')) {
        loadFeaturedCourses();
    }
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup FAQ accordions
    setupFAQ();
});

// Authentication functions
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('user'));
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    
    if (user) {
        authButtons.classList.add('hidden');
        userMenu.classList.remove('hidden');
    } else {
        authButtons.classList.remove('hidden');
        userMenu.classList.add('hidden');
    }
}

function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
}

// Cart functions
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

function addToCart(courseId) {
    const cart = getCart();
    const course = courses.find(c => c.id === courseId);
    
    if (course && !cart.find(item => item.id === courseId)) {
        cart.push(course);
        setCart(cart);
        showNotification('Course added to cart!', 'success');
    } else if (cart.find(item => item.id === courseId)) {
        showNotification('Course already in cart!', 'warning');
    }
}

function removeFromCart(courseId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== courseId);
    setCart(updatedCart);
    showNotification('Course removed from cart', 'success');
    
    // Refresh cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCartItems();
    }
}

// Course display functions
function loadFeaturedCourses() {
    const container = document.getElementById('featured-courses');
    const featuredCourses = courses.slice(0, 4);
    
    container.innerHTML = featuredCourses.map(course => createCourseCard(course)).join('');
}

function createCourseCard(course) {
    const discount = Math.round((1 - course.price / course.originalPrice) * 100);
    
    return `
        <div class="course-card">
            <div class="course-image">
                <i class="fas fa-${getCourseIcon(course.category)}"></i>
            </div>
            <div class="course-content">
                <div class="course-category">${formatCategory(course.category)}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">${course.instructor}</p>
                <div class="course-meta">
                    <span class="course-rating">
                        <i class="fas fa-star"></i> ${course.rating}
                    </span>
                    <span><i class="fas fa-users"></i> ${formatNumber(course.students)}</span>
                    <span><i class="fas fa-clock"></i> ${course.duration}</span>
                </div>
                <div class="course-price">
                    <div>
                        <span class="current-price">$${course.price}</span>
                        <span class="original-price">$${course.originalPrice}</span>
                    </div>
                    <span class="discount">${discount}% OFF</span>
                </div>
                <div class="course-actions">
                    <a href="course-detail.html?id=${course.id}" class="btn btn-outline btn-full">View Details</a>
                    <button class="btn btn-primary btn-full" onclick="addToCart(${course.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

function getCourseIcon(category) {
    const icons = {
        'web-development': 'laptop-code',
        'data-science': 'chart-line',
        'mobile-development': 'mobile-alt',
        'design': 'palette',
        'marketing': 'bullhorn',
        'business': 'briefcase'
    };
    return icons[category] || 'book';
}

function formatCategory(category) {
    return category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#4f46e5'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mobile menu
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.backgroundColor = 'white';
            navMenu.style.padding = '20px';
            navMenu.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    }
}

// FAQ accordion
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                item.classList.toggle('active');
            });
        }
    });
}

// Utility function to get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}