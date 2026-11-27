// Load course detail page
document.addEventListener('DOMContentLoaded', function() {
    const courseId = getUrlParameter('id');
    if (courseId) {
        loadCourseDetail(courseId);
    } else {
        // Redirect to courses page if no ID provided
        window.location.href = 'courses.html';
    }
});

function loadCourseDetail(courseId) {
    const course = courses.find(c => c.id === parseInt(courseId));
    
    if (!course) {
        showNotification('Course not found', 'error');
        window.location.href = 'courses.html';
        return;
    }
    
    // Update page title
    document.title = `${course.title} - CourseHub`;
    
    // Update breadcrumb
    const breadcrumb = document.getElementById('course-breadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = course.title;
    }
    
    // Update course title
    const title = document.getElementById('course-title');
    if (title) {
        title.textContent = course.title;
    }
    
    // Update course meta
    const rating = document.getElementById('course-rating');
    if (rating) {
        rating.textContent = course.rating;
    }
    
    const students = document.getElementById('course-students');
    if (students) {
        students.textContent = `${formatNumber(course.students)} students`;
    }
    
    const duration = document.getElementById('course-duration');
    if (duration) {
        duration.textContent = course.duration;
    }
    
    const level = document.getElementById('course-level');
    if (level) {
        level.textContent = course.level.charAt(0).toUpperCase() + course.level.slice(1);
    }
    
    // Update course description
    const description = document.getElementById('course-description');
    if (description) {
        description.textContent = course.description;
    }
    
    // Update instructor info
    const instructorName = document.getElementById('instructor-name');
    if (instructorName) {
        instructorName.textContent = course.instructor;
    }
    
    const instructorAvatar = document.getElementById('instructor-avatar');
    if (instructorAvatar) {
        const initials = course.instructor.split(' ').map(name => name[0]).join('').toUpperCase();
        instructorAvatar.textContent = initials;
    }
    
    // Update course price
    const coursePrice = document.getElementById('course-price');
    if (coursePrice) {
        coursePrice.textContent = `$${course.price}`;
    }
    
    const originalPrice = document.getElementById('course-original-price');
    if (originalPrice) {
        originalPrice.textContent = `$${course.originalPrice}`;
    }
    
    // Update curriculum
    const curriculumContainer = document.getElementById('course-curriculum');
    if (curriculumContainer && course.curriculum) {
        curriculumContainer.innerHTML = course.curriculum.map((section, index) => `
            <div class="curriculum-item">
                <h4>Section ${index + 1}: ${section.title}</h4>
                <p>${section.lessons} lessons</p>
            </div>
        `).join('');
    }
    
    // Update reviews
    const reviewsList = document.getElementById('reviews-list');
    if (reviewsList && course.reviews) {
        reviewsList.innerHTML = course.reviews.map(review => `
            <div class="review-item">
                <div class="review-author">
                    <strong>${review.name}</strong>
                    <div class="review-rating">
                        ${Array(5).fill(0).map((_, i) => 
                            `<i class="fas fa-star${i < review.rating ? '' : '-o'}"></i>`
                        ).join('')}
                    </div>
                </div>
                <p>${review.comment}</p>
            </div>
        `).join('');
    }
    
    // Update add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.onclick = () => addToCart(course.id);
    }
    
    // Update buy now button
    const buyNowBtn = document.getElementById('buy-now-btn');
    if (buyNowBtn) {
        buyNowBtn.onclick = () => {
            addToCart(course.id);
            window.location.href = 'checkout.html';
        };
    }
    
    // Check if course is already in cart
    const cart = getCart();
    if (cart.find(item => item.id === course.id)) {
        if (addToCartBtn) {
            addToCartBtn.textContent = 'In Cart';
            addToCartBtn.disabled = true;
        }
    }
    
    // Check if user already purchased this course
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.purchasedCourses && user.purchasedCourses.includes(course.id)) {
        if (addToCartBtn) {
            addToCartBtn.textContent = 'Purchased';
            addToCartBtn.disabled = true;
        }
        if (buyNowBtn) {
            buyNowBtn.textContent = 'View in Dashboard';
            buyNowBtn.onclick = () => window.location.href = 'dashboard.html';
        }
    }
}