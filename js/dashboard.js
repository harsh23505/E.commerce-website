// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        showNotification('Please login to access dashboard', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
        return;
    }
    
    // Load user information
    loadUserInfo(user);
    
    // Load user's courses
    loadUserCourses(user);
    
    // Load progress stats
    loadProgressStats(user);
    
    // Load certificates
    loadCertificates(user);
    
    // Setup tab navigation
    setupTabNavigation();
    
    // Setup settings form
    setupSettingsForm(user);
});

function loadUserInfo(user) {
    const username = document.getElementById('dashboard-username');
    const email = document.getElementById('dashboard-email');
    const avatar = document.getElementById('dashboard-avatar');
    
    if (username) username.textContent = user.name;
    if (email) email.textContent = user.email;
    
    if (avatar) {
        const initials = user.name.split(' ').map(name => name[0]).join('').toUpperCase();
        avatar.textContent = initials;
    }
}

function loadUserCourses(user) {
    const container = document.getElementById('my-courses-grid');
    const noCourses = document.getElementById('no-courses');
    
    if (!container) return;
    
    const purchasedCourseIds = user.purchasedCourses || [];
    const purchasedCourses = courses.filter(course => purchasedCourseIds.includes(course.id));
    
    if (purchasedCourses.length === 0) {
        container.classList.add('hidden');
        noCourses.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        noCourses.classList.add('hidden');
        
        container.innerHTML = purchasedCourses.map(course => `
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
                        <span><i class="fas fa-clock"></i> ${course.duration}</span>
                    </div>
                    <div class="course-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${getCourseProgress(course.id)}%"></div>
                        </div>
                        <span class="progress-text">${getCourseProgress(course.id)}% Complete</span>
                    </div>
                    <button class="btn btn-primary btn-full" onclick="continueCourse(${course.id})">
                        Continue Learning
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function getCourseProgress(courseId) {
    // Simulate progress - in production, this would come from a database
    const progressData = JSON.parse(localStorage.getItem('courseProgress')) || {};
    return progressData[courseId] || Math.floor(Math.random() * 100);
}

function loadProgressStats(user) {
    const purchasedCourseIds = user.purchasedCourses || [];
    const totalCourses = purchasedCourseIds.length;
    
    // Simulate progress stats
    const inProgress = Math.min(totalCourses, Math.floor(Math.random() * (totalCourses + 1)));
    const completed = Math.max(0, totalCourses - inProgress);
    const hoursLearned = totalCourses * Math.floor(Math.random() * 20 + 10);
    
    const totalCoursesEl = document.getElementById('total-courses');
    const inProgressEl = document.getElementById('in-progress');
    const completedEl = document.getElementById('completed');
    const hoursLearnedEl = document.getElementById('hours-learned');
    
    if (totalCoursesEl) totalCoursesEl.textContent = totalCourses;
    if (inProgressEl) inProgressEl.textContent = inProgress;
    if (completedEl) completedEl.textContent = completed;
    if (hoursLearnedEl) hoursLearnedEl.textContent = hoursLearned;
    
    // Load progress list
    loadProgressList(user);
}

function loadProgressList(user) {
    const container = document.getElementById('progress-list');
    if (!container) return;
    
    const purchasedCourseIds = user.purchasedCourses || [];
    const purchasedCourses = courses.filter(course => purchasedCourseIds.includes(course.id));
    
    if (purchasedCourses.length === 0) {
        container.innerHTML = '<p>No courses in progress</p>';
        return;
    }
    
    container.innerHTML = purchasedCourses.map(course => {
        const progress = getCourseProgress(course.id);
        return `
            <div class="progress-item">
                <div class="progress-item-header">
                    <strong>${course.title}</strong>
                    <span>${progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

function loadCertificates(user) {
    const container = document.getElementById('certificates-grid');
    const noCertificates = document.getElementById('no-certificates');
    
    if (!container) return;
    
    const purchasedCourseIds = user.purchasedCourses || [];
    const purchasedCourses = courses.filter(course => purchasedCourseIds.includes(course.id));
    
    // Only show certificates for completed courses (progress >= 100%)
    const completedCourses = purchasedCourses.filter(course => getCourseProgress(course.id) >= 100);
    
    if (completedCourses.length === 0) {
        container.classList.add('hidden');
        noCertificates.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        noCertificates.classList.add('hidden');
        
        container.innerHTML = completedCourses.map(course => `
            <div class="certificate-card">
                <div class="certificate-icon">
                    <i class="fas fa-certificate"></i>
                </div>
                <h3>${course.title}</h3>
                <p>Completed on ${new Date().toLocaleDateString()}</p>
                <button class="btn btn-outline" onclick="downloadCertificate(${course.id})">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        `).join('');
    }
}

function setupTabNavigation() {
    const navLinks = document.querySelectorAll('.dashboard-nav a');
    const tabs = document.querySelectorAll('.dashboard-tab');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and tabs
            navLinks.forEach(l => l.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding tab
            const tabId = this.getAttribute('data-tab');
            const tab = document.getElementById(tabId);
            if (tab) {
                tab.classList.add('active');
            }
        });
    });
}

function setupSettingsForm(user) {
    const settingsName = document.getElementById('settings-name');
    const settingsEmail = document.getElementById('settings-email');
    
    if (settingsName) settingsName.value = user.name;
    if (settingsEmail) settingsEmail.value = user.email;
}

function handleSettingsUpdate(event) {
    event.preventDefault();
    
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return;
    
    const name = document.getElementById('settings-name').value;
    const email = document.getElementById('settings-email').value;
    const phone = document.getElementById('settings-phone').value;
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmNewPassword = document.getElementById('confirm-new-password').value;
    
    // Update basic info
    if (name && name !== user.name) {
        user.name = name;
    }
    
    if (email && email !== user.email && isValidEmail(email)) {
        user.email = email;
    }
    
    // Handle password change
    if (currentPassword && newPassword) {
        if (currentPassword !== user.password) {
            showNotification('Current password is incorrect', 'error');
            return;
        }
        
        if (newPassword.length < 6) {
            showNotification('New password must be at least 6 characters', 'error');
            return;
        }
        
        if (newPassword !== confirmNewPassword) {
            showNotification('New passwords do not match', 'error');
            return;
        }
        
        user.password = newPassword;
    }
    
    // Update user in localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        users[userIndex] = user;
        localStorage.setItem('users', JSON.stringify(users));
    }
    localStorage.setItem('user', JSON.stringify(user));
    
    showNotification('Settings updated successfully!', 'success');
    
    // Reload user info
    loadUserInfo(user);
}

function continueCourse(courseId) {
    // Update progress
    const progressData = JSON.parse(localStorage.getItem('courseProgress')) || {};
    const currentProgress = progressData[courseId] || 0;
    progressData[courseId] = Math.min(100, currentProgress + 10);
    localStorage.setItem('courseProgress', JSON.stringify(progressData));
    
    // In a real application, this would redirect to the course player
    showNotification('Opening course...', 'info');
    setTimeout(() => {
        // Simulate opening course
        window.location.href = `course-detail.html?id=${courseId}`;
    }, 1000);
}

function downloadCertificate(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (course) {
        showNotification(`Downloading certificate for ${course.title}...`, 'info');
        // In a real application, this would generate and download a PDF certificate
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}