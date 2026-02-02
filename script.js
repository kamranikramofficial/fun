// Create confetti on page load
document.addEventListener('DOMContentLoaded', () => {
    createConfetti();
});

function createConfetti() {
    const container = document.getElementById('confetti');
    if (!container) return;
    
    const colors = ['#FF6B9D', '#C779D0', '#4ECDC4', '#FFC371', '#667eea'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 50);
    }
}

// Get name from URL
function getNameFromUrl() {
    const pathParts = window.location.pathname.split('/');
    const nameIndex = pathParts.findIndex(part => part === 'name') + 1;
    if (nameIndex > 0 && nameIndex < pathParts.length) {
        return decodeURIComponent(pathParts[nameIndex]);
    }
    return null;
}

// Format name for display
function formatName(name) {
    if (!name) return '';
    return name.charAt(0).toUpperCase() + name.slice(1);
}
