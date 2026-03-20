export function initUI() {
    const drawer = document.getElementById('mobile-drawer');
    const drawerContent = document.getElementById('drawer-content');
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const closeDrawerBtn = document.getElementById('btn-close-drawer');

    function toggleDrawer() {
        if (drawer.classList.contains('hidden')) {
            drawer.classList.remove('hidden');
            setTimeout(() => {
                drawerContent.classList.remove('translate-y-full');
            }, 10);
        } else {
            drawerContent.classList.add('translate-y-full');
            setTimeout(() => {
                drawer.classList.add('hidden');
            }, 300);
        }
    }

    if(menuToggle) {
        menuToggle.addEventListener('click', toggleDrawer);
    }

    if(closeDrawerBtn) {
        closeDrawerBtn.addEventListener('click', toggleDrawer);
    }
}

export function bindConfigListeners() {
    // Config bindings will go here if added to the Tailwind UI later.
}
