// Shishu Niketan High School - Main JavaScript
// Mobile Menu Functions
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

function toggleSubMenu(id) {
    const sub = document.getElementById(id);
    if (sub) {
        sub.classList.toggle('hidden');
    }
}

// Sticky Header
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    }
});

// Accordion
function toggleAccordion(id) {
    const accordion = document.getElementById(id);
    if (accordion) {
        accordion.classList.toggle('hidden');
    }
}

// Tabs
function openTab(tabId, tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.add('hidden'));
    
    const tabButtons = document.querySelectorAll('[data-tab]');
    tabButtons.forEach(btn => {
        btn.classList.remove('bg-primary', 'text-white');
        btn.classList.add('bg-gray-100', 'text-dark');
    });
    
    document.getElementById(tabId).classList.remove('hidden');
    const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeBtn) {
        activeBtn.classList.remove('bg-gray-100', 'text-dark');
        activeBtn.classList.add('bg-primary', 'text-white');
    }
}

// Search Modal
function openSearch() {
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.getElementById('searchInput').focus();
    }
}

function closeSearch() {
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Result Search Form
function searchResult(event) {
    event.preventDefault();
    const studentId = document.getElementById('studentId').value;
    const examType = document.getElementById('examType').value;
    
    if (studentId) {
        window.location.href = `result-single.html?id=${studentId}&exam=${examType}`;
    }
}

// Notice Filter
function filterNotices(category) {
    const notices = document.querySelectorAll('.notice-card');
    notices.forEach(notice => {
        if (category === 'all' || notice.dataset.category === category) {
            notice.classList.remove('hidden');
        } else {
            notice.classList.add('hidden');
        }
    });
}

// Gallery Filter
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Lazy Loading Images
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
});

// Back to Top Button
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Form Validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });
    
    return isValid;
}

// Counter Animation
function animateCounter(id, target) {
    const counter = document.getElementById(id);
    if (!counter) return;
    
    let count = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            counter.textContent = target + '+';
            clearInterval(timer);
        } else {
            counter.textContent = Math.floor(count);
        }
    }, 30);
}

// Mobile Dropdown Toggle
function toggleMobileDropdown(id) {
    const dropdown = document.getElementById(id);
    if (dropdown) {
        dropdown.classList.toggle('hidden');
    }
}

// Close Alerts
function closeAlert(id) {
    const alert = document.getElementById(id);
    if (alert) {
        alert.classList.add('hidden');
    }
}

// Table Sort
function sortTable(n) {
    const table = document.querySelector('table');
    if (!table) return;
    
    const rows = Array.from(table.rows).slice(1);
    const ascending = table.dataset.sortDir !== 'asc';
    
    rows.sort((a, b) => {
        const aVal = a.cells[n].textContent.trim();
        const bVal = b.cells[n].textContent.trim();
        
        if (!isNaN(aVal) && !isNaN(bVal)) {
            return ascending ? aVal - bVal : bVal - aVal;
        }
        return ascending ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
    
    rows.forEach(row => table.tBodies[0].appendChild(row));
    table.dataset.sortDir = ascending ? 'asc' : 'desc';
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeSearch();
    }
    if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        openSearch();
    }
});

// Print Page
function printPage() {
    window.print();
}

// Copy to Clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    });
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Shishu Niketan High School - Website Loaded');
});