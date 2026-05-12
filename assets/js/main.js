/* ============================================
   Saroar Jahan Sojib — Portfolio
   ============================================ */

(function () {
    'use strict';

    /* ----------- LOADER ----------- */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        setTimeout(() => loader.classList.add('hidden'), 600);
    });

    /* ----------- THEME TOGGLE ----------- */
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    root.setAttribute('data-theme', initialTheme);

    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

    /* ----------- NAV SCROLL & HIDE-ON-SCROLL ----------- */
    const nav = document.getElementById('nav');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function onScroll() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            nav.classList.add('hidden');
        } else {
            nav.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    /* ----------- MOBILE MENU ----------- */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    /* ----------- EXPERIENCE TABS ----------- */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = btn.dataset.tab;
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.querySelector(`.tab-panel[data-panel="${idx}"]`).classList.add('active');
        });
    });

    /* ----------- REVEAL ON SCROLL ----------- */
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const children = section.querySelectorAll('.section-title, .about-grid, .tabs, .skills-grid, .projects-grid, .other-projects, .stats-grid, .extra-achievements, .contact-overline, .contact-title, .contact-description, .btn-lg, .subsection-title');
        children.forEach(child => child.classList.add('reveal'));
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ----------- ACTIVE NAV ON SCROLL ----------- */
    const sectionsForNav = document.querySelectorAll('section[id]');
    const navLinkItems = document.querySelectorAll('.nav-link');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinkItems.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { threshold: 0.3 });

    sectionsForNav.forEach(section => navObserver.observe(section));

    /* ----------- ANIMATED STATS COUNTER ----------- */
    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const useSeparator = el.dataset.separator === 'true';
        const duration = 2000;
        const startTime = performance.now();

        const formatNumber = (num) => {
            const rounded = Math.floor(num);
            return useSeparator ? rounded.toLocaleString('en-US') : String(rounded);
        };

        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutQuart(progress);
            const current = eased * target;
            el.textContent = formatNumber(current) + suffix;
            if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-value[data-target]').forEach(el => statsObserver.observe(el));

    /* ----------- DYNAMIC YEAR ----------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ----------- CONSOLE EASTER EGG ----------- */
    console.log(
        '%cHey there, fellow developer! 👋',
        'color: #64ffda; font-size: 20px; font-weight: bold; font-family: monospace;'
    );
    console.log(
        '%cInterested in the code? Check out the source on GitHub.',
        'color: #8892b0; font-size: 14px; font-family: monospace;'
    );
    console.log(
        '%c→ https://github.com/Saroar-Sojib',
        'color: #64ffda; font-size: 14px; font-family: monospace;'
    );

})();
