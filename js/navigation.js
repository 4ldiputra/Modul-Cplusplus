// Navigation and content loading system

let completedSections = new Set();
const totalSections = 11;

// List of all sections
const sections = [
    'pengenalan', 'variabel', 'operator', 'percabangan', 
    'perulangan', 'array', 'struct', 'enum', 
    'fungsi', 'algoritma', 'proyek'
];

// Load completed sections from sessionStorage
function loadProgress() {
    const saved = sessionStorage.getItem('completedSections');
    if (saved) {
        completedSections = new Set(JSON.parse(saved));
    }
    updateProgress();
}

// Save progress to sessionStorage
function saveProgress() {
    sessionStorage.setItem('completedSections', JSON.stringify([...completedSections]));
}

// Load section content dynamically
async function loadSection(sectionId) {
    const contentArea = document.getElementById('contentArea');
    const navItems = document.querySelectorAll('.nav-item');
    
    // Show loading state
    contentArea.innerHTML = '<div class="loading-container" style="text-align: center; padding: 50px;"><div class="loading"></div><p>Memuat konten...</p></div>';
    
    try {
        // Load section content from separate HTML file
        const response = await fetch(`sections/${sectionId}.html`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const content = await response.text();
        contentArea.innerHTML = content;
        
        // Update navigation
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        // Find and activate the clicked nav item
        const activeItem = Array.from(navItems).find(item => 
            item.getAttribute('onclick').includes(sectionId)
        );
        if (activeItem) {
            activeItem.classList.add('active');
        }
        
        // Mark section as completed
        completedSections.add(sectionId);
        updateProgress();
        saveProgress();
        
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Initialize section-specific functionality
        initializeSectionFeatures();
        
    } catch (error) {
        console.error('Error loading section:', error);
        contentArea.innerHTML = `
            <div class="error-container" style="text-align: center; padding: 50px;">
                <h2>❌ Gagal Memuat Konten</h2>
                <p>Maaf, terjadi kesalahan saat memuat konten "${sectionId}".</p>
                <p>Error: ${error.message}</p>
                <button onclick="loadSection('${sectionId}')" class="btn">Coba Lagi</button>
            </div>
        `;
    }
}

// Update progress bar and text
function updateProgress() {
    const progress = (completedSections.size / totalSections) * 100;
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill) {
        progressFill.style.width = progress + '%';
    }
    
    if (progressText) {
        progressText.textContent = 
            `Progress: ${Math.round(progress)}% (${completedSections.size}/${totalSections})`;
    }
}

// Initialize features for loaded sections
function initializeSectionFeatures() {
    // Add copy to clipboard functionality for code blocks
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach(block => {
        // Remove any existing event listeners
        block.replaceWith(block.cloneNode(true));
    });
    
    // Re-add event listeners to new code blocks
    const newCodeBlocks = document.querySelectorAll('.code-block');
    newCodeBlocks.forEach(block => {
        block.addEventListener('click', function() {
            navigator.clipboard.writeText(this.textContent.replace(/C\+\+/, '').trim()).then(() => {
                showNotification('Kode berhasil disalin!', 'success');
            }).catch(() => {
                showNotification('Gagal menyalin kode', 'error');
            });
        });
        
        // Add hover effect
        block.style.cursor = 'pointer';
        block.title = 'Klik untuk menyalin kode';
    });
    
    // Add smooth scrolling to internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Navigate to next/previous section
function navigateSection(direction) {
    const currentSection = getCurrentSection();
    const currentIndex = sections.indexOf(currentSection);
    
    let newIndex;
    if (direction === 'next' && currentIndex < sections.length - 1) {
        newIndex = currentIndex + 1;
    } else if (direction === 'prev' && currentIndex > 0) {
        newIndex = currentIndex - 1;
    } else {
        return; // Can't navigate further
    }
    
    loadSection(sections[newIndex]);
}

// Get current active section
function getCurrentSection() {
    const activeItem = document.querySelector('.nav-item.active');
    if (activeItem) {
        const onclickAttr = activeItem.getAttribute('onclick');
        const match = onclickAttr.match(/loadSection\('(.+)'\)/);
        return match ? match[1] : 'pengenalan';
    }
    return 'pengenalan';
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // Only work if user is authenticated
    if (sessionStorage.getItem('isAuthenticated') !== 'true') {
        return;
    }
    
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                navigateSection('prev');
                break;
            case 'ArrowRight':
                e.preventDefault();
                navigateSection('next');
                break;
        }
    }
    
    // ESC key to show keyboard shortcuts
    if (e.key === 'F1' || (e.key === 'h' && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        showKeyboardShortcuts();
    }
});

// Show keyboard shortcuts modal
function showKeyboardShortcuts() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 10px; max-width: 400px; width: 90%;">
            <h3 style="margin-bottom: 20px; color: #2c3e50;">⌨️ Keyboard Shortcuts</h3>
            <ul style="list-style: none; padding: 0;">
                <li style="margin-bottom: 10px;"><kbd>Ctrl + ←</kbd> Materi Sebelumnya</li>
                <li style="margin-bottom: 10px;"><kbd>Ctrl + →</kbd> Materi Selanjutnya</li>
                <li style="margin-bottom: 10px;"><kbd>F1</kbd> Bantuan Keyboard</li>
                <li style="margin-bottom: 10px;"><kbd>Click</kbd> pada kode untuk copy</li>
            </ul>
            <button onclick="this.parentElement.parentElement.remove()" style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; float: right;">Tutup</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Initialize navigation when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
});