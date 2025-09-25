// Main JavaScript file for additional functionality

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize app features
function initializeApp() {
    // Add version info to console (only for authenticated users)
    if (sessionStorage.getItem('isAuthenticated') === 'true') {
        console.log('%cModul Pemrograman C++ v2.0', 'color: #667eea; font-size: 16px; font-weight: bold;');
        console.log('%cSelamat belajar! 🚀', 'color: #27ae60; font-size: 14px;');
    }
    
    // Initialize tooltips
    initializeTooltips();
    
    // Add page visibility change handler
    handlePageVisibility();
    
    // Add print functionality
    addPrintSupport();
    
    // Add dark mode toggle (bonus feature)
    addDarkModeToggle();
    
    // Add search functionality
    addSearchFeature();
}

// Initialize tooltips for interactive elements
function initializeTooltips() {
    const elementsWithTooltips = [
        { selector: '.nav-item', tooltip: 'Klik untuk membuka materi' },
        { selector: '.progress-bar', tooltip: 'Progress pembelajaran Anda' },
        { selector: '.login-btn', tooltip: 'Masuk ke sistem pembelajaran' }
    ];
    
    elementsWithTooltips.forEach(({ selector, tooltip }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            if (!element.title) {
                element.title = tooltip;
            }
        });
    });
}

// Handle page visibility changes
function handlePageVisibility() {
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            document.title = '⏸️ Paused - Modul C++';
        } else {
            document.title = 'Modul Pemrograman Dasar C++';
        }
    });
}

// Add print support
function addPrintSupport() {
    // Add print button to content area
    const printButton = document.createElement('button');
    printButton.innerHTML = '🖨️ Cetak Materi';
    printButton.className = 'btn print-btn';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        display: none;
    `;
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printButton);
    
    // Show print button only when authenticated
    const observer = new MutationObserver(function(mutations) {
        const mainContent = document.getElementById('mainContent');
        if (mainContent && mainContent.style.display !== 'none') {
            printButton.style.display = 'block';
        } else {
            printButton.style.display = 'none';
        }
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
    
    // Add print styles
    const printStyles = document.createElement('style');
    printStyles.textContent = `
        @media print {
            .login-container, .navigation, footer, .print-btn { display: none !important; }
            .content { box-shadow: none !important; background: white !important; }
            body { background: white !important; }
            .code-block { background: #f8f9fa !important; color: #2c3e50 !important; border: 1px solid #ddd !important; }
        }
    `;
    document.head.appendChild(printStyles);
}

// Add dark mode toggle (bonus feature)
function addDarkModeToggle() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '🌙';
    darkModeToggle.title = 'Toggle Dark Mode';
    darkModeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.2);
        color: white;
        font-size: 20px;
        cursor: pointer;
        z-index: 1001;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(darkModeToggle);
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        this.innerHTML = isDark ? '☀️' : '🌙';
        localStorage.setItem('darkMode', isDark);
    });
    
    // Load saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '☀️';
    }
    
    // Add dark mode styles
    const darkModeStyles = document.createElement('style');
    darkModeStyles.textContent = `
        .dark-mode {
            background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%) !important;
        }
        .dark-mode .content {
            background: rgba(44, 62, 80, 0.95) !important;
            color: #ecf0f1 !important;
        }
        .dark-mode h2, .dark-mode h3, .dark-mode h4 {
            color: #ecf0f1 !important;
        }
        .dark-mode p, .dark-mode li {
            color: #bdc3c7 !important;
        }
        .dark-mode .code-block {
            background: #1e1e1e !important;
        }
        .dark-mode header {
            background: rgba(44, 62, 80, 0.95) !important;
            color: #ecf0f1 !important;
        }
        .dark-mode .subtitle {
            color: #95a5a6 !important;
        }
    `;
    document.head.appendChild(darkModeStyles);
}

// Add search functionality
function addSearchFeature() {
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 1002;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Cari materi...';
    searchInput.style.cssText = `
        width: 200px;
        padding: 10px;
        border: none;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
    `;
    
    searchInput.addEventListener('focus', function() {
        this.style.width = '250px';
    });
    
    searchInput.addEventListener('blur', function() {
        if (!this.value) {
            this.style.width = '200px';
        }
    });
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (query.length > 2) {
            performSearch(query);
        }
    });
    
    searchContainer.appendChild(searchInput);
    document.body.appendChild(searchContainer);
}

// Perform search in content
function performSearch(query) {
    // This is a basic search implementation
    const searchResults = [];
    const sectionKeywords = {
        'pengenalan': ['c++', 'sejarah', 'compiler', 'hello world', 'instalasi'],
        'variabel': ['variable', 'int', 'float', 'double', 'char', 'bool', 'tipe data'],
        'operator': ['aritmatika', '+', '-', '*', '/', '%', 'perbandingan', 'logika'],
        'percabangan': ['if', 'else', 'switch', 'case', 'kondisi'],
        'perulangan': ['for', 'while', 'do-while', 'loop', 'iterasi'],
        'array': ['array', 'string', 'larik', 'indeks'],
        'struct': ['struktur', 'struct', 'data'],
        'enum': ['enumerasi', 'enum'],
        'fungsi': ['function', 'fungsi', 'prosedur', 'parameter'],
        'algoritma': ['sorting', 'searching', 'bubble', 'binary'],
        'proyek': ['inventory', 'final project', 'inventaris']
    };
    
    Object.keys(sectionKeywords).forEach(section => {
        const keywords = sectionKeywords[section];
        if (keywords.some(keyword => keyword.includes(query) || query.includes(keyword))) {
            searchResults.push(section);
        }
    });
    
    if (searchResults.length > 0) {
        showSearchResults(query, searchResults);
    }
}

// Show search results
function showSearchResults(query, results) {
    // Remove existing search results
    const existingResults = document.querySelector('.search-results');
    if (existingResults) {
        existingResults.remove();
    }
    
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    resultsContainer.style.cssText = `
        position: fixed;
        top: 130px;
        right: 20px;
        width: 250px;
        max-height: 300px;
        overflow-y: auto;
        background: white;
        border-radius: 10px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        z-index: 1003;
        padding: 15px;
    `;
    
    resultsContainer.innerHTML = `
        <h4 style="margin: 0 0 10px 0; color: #2c3e50;">Hasil pencarian: "${query}"</h4>
        ${results.map(section => {
            const sectionNames = {
                'pengenalan': 'Pengenalan C++',
                'variabel': 'Variabel & Tipe Data',
                'operator': 'Operator',
                'percabangan': 'Percabangan',
                'perulangan': 'Perulangan',
                'array': 'Array & String',
                'struct': 'Struktur (Struct)',
                'enum': 'Enumerasi (Enum)',
                'fungsi': 'Fungsi & Prosedur',
                'algoritma': 'Sorting & Searching',
                'proyek': 'Proyek Akhir'
            };
            
            return `<div class="search-result-item" onclick="loadSection('${section}'); this.parentElement.remove();" style="
                padding: 8px;
                margin: 5px 0;
                background: #f8f9fa;
                border-radius: 5px;
                cursor: pointer;
                transition: background 0.3s ease;
            " onmouseover="this.style.background='#e9ecef'" onmouseout="this.style.background='#f8f9fa'">
                ${sectionNames[section]}
            </div>`;
        }).join('')}
    `;
    
    document.body.appendChild(resultsContainer);
    
    // Close search results when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeSearch(e) {
            if (!resultsContainer.contains(e.target) && !e.target.matches('input[placeholder="Cari materi..."]')) {
                resultsContainer.remove();
                document.removeEventListener('click', closeSearch);
            }
        });
    }, 100);
}

// Add performance monitoring (basic)
function monitorPerformance() {
    if (sessionStorage.getItem('isAuthenticated') === 'true') {
        window.addEventListener('load', function() {
            const loadTime = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
            console.log(`⚡ Page loaded in ${loadTime}ms`);
        });
    }
}

// Initialize performance monitoring
monitorPerformance();

// Export functions for external use
window.ModuleCPP = {
    loadSection,
    navigateSection,
    showNotification,
    getCurrentSection,
    updateProgress
};