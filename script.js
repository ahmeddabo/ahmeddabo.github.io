document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileSidebar = document.getElementById('sidebar-nav');
    const overlay = document.getElementById('sidebar-overlay');

    if (mobileMenuBtn && mobileSidebar && overlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileSidebar.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
        });

        overlay.addEventListener('click', () => {
            mobileSidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        });
    }

    // Dynamic active link highlighting based on current pathname
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('bg-blue-600', 'text-white');
            link.classList.remove('text-slate-300', 'hover:bg-slate-800');
        }
    });
});