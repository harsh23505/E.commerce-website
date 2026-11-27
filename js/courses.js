// Load all courses on the courses page
document.addEventListener('DOMContentLoaded', function() {
    loadAllCourses();
    setupFilterListeners();
    setupSearchListener();
    setupSortListener();
});

function loadAllCourses() {
    const container = document.getElementById('all-courses');
    if (container) {
        container.innerHTML = courses.map(course => createCourseCard(course)).join('');
    }
}

function setupFilterListeners() {
    const filterCheckboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
    const priceRadios = document.querySelectorAll('input[name="price"]');
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });
    
    priceRadios.forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });
}

function setupSearchListener() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.querySelector('.btn-search');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function setupSortListener() {
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', applySort);
    }
}

function applyFilters() {
    const container = document.getElementById('all-courses');
    if (!container) return;
    
    // Get selected categories
    const selectedCategories = Array.from(document.querySelectorAll('.filter-options input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    
    // Get selected price filter
    const priceFilter = document.querySelector('input[name="price"]:checked')?.value || 'all';
    
    // Get selected levels
    const selectedLevels = Array.from(document.querySelectorAll('.filter-options input[type="checkbox"]:checked'))
        .filter(cb => ['beginner', 'intermediate', 'advanced'].includes(cb.value))
        .map(cb => cb.value);
    
    // Filter courses
    let filteredCourses = courses.filter(course => {
        // Category filter
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(course.category);
        
        // Price filter
        let priceMatch = true;
        if (priceFilter === 'free') {
            priceMatch = course.price === 0;
        } else if (priceFilter === 'paid') {
            priceMatch = course.price > 0;
        }
        
        // Level filter
        const levelMatch = selectedLevels.length === 0 || selectedLevels.includes(course.level);
        
        return categoryMatch && priceMatch && levelMatch;
    });
    
    container.innerHTML = filteredCourses.map(course => createCourseCard(course)).join('');
    
    // Update pagination info
    updatePagination(filteredCourses.length);
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    const container = document.getElementById('all-courses');
    
    if (!searchInput || !container) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        loadAllCourses();
        return;
    }
    
    const filteredCourses = courses.filter(course => 
        course.title.toLowerCase().includes(searchTerm) ||
        course.instructor.toLowerCase().includes(searchTerm) ||
        course.category.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm)
    );
    
    container.innerHTML = filteredCourses.map(course => createCourseCard(course)).join('');
    updatePagination(filteredCourses.length);
}

function applySort() {
    const sortSelect = document.getElementById('sort-select');
    const container = document.getElementById('all-courses');
    
    if (!sortSelect || !container) return;
    
    const sortBy = sortSelect.value;
    let sortedCourses = [...courses];
    
    switch (sortBy) {
        case 'newest':
            sortedCourses.reverse();
            break;
        case 'price-low':
            sortedCourses.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedCourses.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedCourses.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
        default:
            sortedCourses.sort((a, b) => b.students - a.students);
            break;
    }
    
    container.innerHTML = sortedCourses.map(course => createCourseCard(course)).join('');
}

function updatePagination(totalCourses) {
    const pageInfo = document.querySelector('.page-info');
    if (pageInfo) {
        pageInfo.textContent = `Showing ${totalCourses} courses`;
    }
}