document.addEventListener('DOMContentLoaded', () => {
    // 1. Logika Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab');

            // 1. Update tombol aktif
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // 2. Update konten aktif
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });

            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            console.log(`Tab aktif: ${targetId}`);
        });
    });

    // 2. Animasi Masuk Sederhana untuk List Pengalaman
    const expItems = document.querySelectorAll('.exp-item');
    expItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(15px)';
        item.style.transition = `all 0.5s cubic-bezier(0.23, 1, 0.32, 1) ${index * 0.15}s`;

        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 100);
    });

    // 3. Efek Hover Halus pada Kartu (Scale)
    const card = document.querySelector('.profile-card');
    card.addEventListener('mouseenter', () => {
        // card.style.transform = 'translateY(-5px)';
        card.style.transition = 'all 0.4s ease';
    });

    card.addEventListener('mouseleave', () => {
        // card.style.transform = 'translateY(0)';
    });

    // 4. Fitur Dark/Light Mode
    const themeToggle = document.getElementById('theme-toggle');

    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');

        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            updateThemeIcon(nextTheme);
        });

        function updateThemeIcon(theme) {
            if (!themeIcon) return;

            if (theme === 'dark') {
                themeIcon.setAttribute('data-lucide', 'sun');
            } else {
                themeIcon.setAttribute('data-lucide', 'moon');
            }

            // Re-create icons to reflect the change
            if (window.lucide) {
                window.lucide.createIcons();
            }
        }
    }
});
