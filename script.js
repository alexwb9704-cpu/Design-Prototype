// Tab Navigation
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const navTabs = document.querySelectorAll('.nav-tab');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    navTabs.forEach(nav => nav.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Profile Management
function updateProfile() {
    const major = document.getElementById('major').value;
    const skills = document.getElementById('skills').value;
    
    if (major && skills) {
        alert('✅ Profile updated! AI is generating personalized career pathways for you...');
        
        // Switch to pathways tab
        const pathwaysTab = document.querySelectorAll('.nav-tab')[1];
        const tabs = document.querySelectorAll('.tab-content');
        const navTabs = document.querySelectorAll('.nav-tab');
        
        tabs.forEach(tab => tab.classList.remove('active'));
        navTabs.forEach(nav => nav.classList.remove('active'));
        
        document.getElementById('pathways').classList.add('active');
        pathwaysTab.classList.add('active');
    } else {
        alert('⚠️ Please fill in at least your major and key skills to continue.');
    }
}

// Career Path Selection
function selectCareer(card) {
    const cards = document.querySelectorAll('.career-card');
    cards.forEach(c => {
        c.style.borderColor = '#e9ecef';
        c.style.background = 'white';
    });
    
    card.style.borderColor = '#667eea';
    card.style.background = '#f0f4ff';
    
    setTimeout(() => {
        card.style.background = 'white';
    }, 300);
}

// Bookmark Toggle
function toggleBookmark(btn) {
    btn.classList.toggle('bookmarked');
    if (btn.classList.contains('bookmarked')) {
        btn.textContent = '⭐ Bookmarked';
    } else {
        btn.textContent = '🔖 Bookmark';
    }
}

// Job Application
function applyToJob(btn) {
    btn.textContent = '✅ Applied';
    btn.style.background = '#28a745';
    btn.disabled = true;
    
    const card = btn.closest('.opportunity-card');
    const jobTitle = card.querySelector('h3').textContent;
    
    setTimeout(() => {
        alert(`🎉 Application submitted for ${jobTitle}! Check your dashboard for tracking.`);
    }, 300);
}

// Filter functionality (optional enhancement)
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchOpp');
    const locationFilter = document.getElementById('locationFilter');
    const typeFilter = document.getElementById('typeFilter');
    const industryFilter = document.getElementById('industryFilter');
    
    // Add event listeners for filters
    if (searchInput) {
        searchInput.addEventListener('input', filterOpportunities);
    }
    if (locationFilter) {
        locationFilter.addEventListener('change', filterOpportunities);
    }
    if (typeFilter) {
        typeFilter.addEventListener('change', filterOpportunities);
    }
    if (industryFilter) {
        industryFilter.addEventListener('change', filterOpportunities);
    }
});

function filterOpportunities() {
    // This is a placeholder for filter functionality
    // In a real implementation, this would filter the opportunities based on the selected criteria
    console.log('Filtering opportunities...');
}