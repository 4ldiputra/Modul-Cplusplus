// Kode akses rahasia
const ACCESS_CODE = "CPP2024SECURE";

// Fungsi untuk memeriksa kode akses
function checkAccess() {
    const inputCode = document.getElementById('accessCode').value.trim();
    const errorMessage = document.getElementById('errorMessage');
    
    if (inputCode === ACCESS_CODE) {
        // Login berhasil
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
        
        // Set session
        sessionStorage.setItem('isAuthenticated', 'true');
        
        // Load initial section
        loadSection('pengenalan');
        
        // Show success message briefly
        showNotification('Login berhasil! Selamat belajar!', 'success');
    } else {
        // Login gagal
        errorMessage.textContent = 'Kode akses tidak valid! Silakan coba lagi.';
        errorMessage.style.display = 'block';
        
        // Clear input
        document.getElementById('accessCode').value = '';
        document.getElementById('accessCode').focus();
        
        // Hide error after 3 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
}

// Fungsi logout
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        sessionStorage.removeItem('isAuthenticated');
        sessionStorage.removeItem('completedSections');
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('mainContent').style.display = 'none';
        document.getElementById('accessCode').value = '';
        
        showNotification('Anda telah logout', 'info');
    }
}

// Cek autentifikasi saat halaman dimuat
function checkAuthentication() {
    const isAuthenticated = sessionStorage.getItem('isAuthenticated');
    
    if (isAuthenticated === 'true') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
        loadSection('pengenalan');
    } else {
        document.getElementById('loginScreen').style.display = 'flex';
        document.getElementById('mainContent').style.display = 'none';
        // Focus pada input kode setelah delay singkat
        setTimeout(() => {
            document.getElementById('accessCode').focus();
        }, 500);
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
    
    // Allow Enter key to submit login
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && document.getElementById('loginScreen').style.display !== 'none') {
            checkAccess();
        }
    });
});

// Fungsi untuk menampilkan notifikasi
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Prevent unauthorized access via console
(function() {
    const originalConsole = console.log;
    console.log = function() {
        if (sessionStorage.getItem('isAuthenticated') !== 'true') {
            return;
        }
        originalConsole.apply(console, arguments);
    };
})();