document.addEventListener('DOMContentLoaded', () => {

    // --- Footer: current year ---
    const currentYear = document.getElementById('currentYear');
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // --- Mobile menu ---
    const menuButton = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.mobile-nav-overlay');

    if (menuButton && mobileNav) {
        const setMenuOpen = (isOpen) => {
            mobileNav.classList.toggle('overlay-active', isOpen);
            mobileNav.inert = !isOpen; // keeps the closed menu out of the tab order
            menuButton.setAttribute('aria-expanded', String(isOpen));
        };

        setMenuOpen(false);
        menuButton.addEventListener('click', () => setMenuOpen(true));

        // Close on the X button or on any menu link
        mobileNav.addEventListener('click', (event) => {
            if (event.target.closest('.close-nav, a')) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && mobileNav.classList.contains('overlay-active')) {
                setMenuOpen(false);
                menuButton.focus();
            }
        });
    }

    // --- Highlight the current page in both menus ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav ul a, .overlay-nav ul a').forEach((link) => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // --- Fade sections in the first time they scroll into view ---
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll('.fade-in-section').forEach((section) => sectionObserver.observe(section));

    // --- Hero background slideshow ---
    const heroSlides = document.querySelectorAll('.hero-bg-slide');
    if (heroSlides.length > 1) {
        const SLIDE_INTERVAL = 60000; // ms each slide stays visible
        let current = 0;

        // Images sit in data-bg and are fetched one slide ahead, so visitors
        // only download the backgrounds they are about to see.
        const loadSlide = (index) => {
            const slide = heroSlides[index % heroSlides.length];
            if (slide.dataset.bg) {
                slide.style.backgroundImage = `url('${slide.dataset.bg}')`;
                delete slide.dataset.bg;
            }
        };

        window.addEventListener('load', () => loadSlide(1));

        setInterval(() => {
            heroSlides[current].classList.remove('active');
            current = (current + 1) % heroSlides.length;
            loadSlide(current);
            heroSlides[current].classList.add('active');
            loadSlide(current + 1);
        }, SLIDE_INTERVAL);
    }

    // --- Logo carousel (Swiper is only loaded on the home page) ---
    if (window.Swiper && document.querySelector('.featured-swiper-container')) {
        new Swiper('.featured-swiper-container', {
            loop: true,
            slidesPerView: 'auto',
            spaceBetween: 20,
            grabCursor: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            breakpoints: {
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1200: { slidesPerView: 5 },
            },
        });
    }

    // --- Contact form (placeholder: messages are NOT sent anywhere yet) ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Dziękujemy za wiadomość! (Potwierdzenie tymczasowe)');
        });
    }
});
