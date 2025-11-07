document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const progressFills = document.querySelectorAll('.progress-fill');
    const pricingCards = document.querySelectorAll('.pricing-card');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    const tabBtns = document.querySelectorAll('.tab-btn');
    const pricingContents = document.querySelectorAll('.pricing-content');
    const currencyBtns = document.querySelectorAll('.currency-btn');

    let currentSection = 'hero';
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 5000;
    let currentCurrency = 'USD';
    let isScrolling = false;

    const showScrollButtonSections = ['portfolio', 'skills', 'pricing', 'contact'];

    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                isScrolling = true;
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                currentSection = targetId;
                updateActiveNavLink(targetId);
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
                setTimeout(() => isScrolling = false, 1000);
            }
        });
    });

    // Mobile menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Active nav link
    function updateActiveNavLink(activeSection) {
        navLinks.forEach(link => link.classList.remove('active'));
        document.querySelector(`.nav-link[data-section="${activeSection}"]`)?.classList.add('active');
    }

    // Scroll section tracking
    function updateActiveSection() {
        if (isScrolling) return;
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.id;
            if (scrollY >= top && scrollY < top + height) {
                if (currentSection !== id) {
                    currentSection = id;
                    updateActiveNavLink(id);
                    activateSectionAnimations(id);
                    updateScrollButtonVisibility(id);
                }
            }
        });
    }

    // Animations
    function activateSectionAnimations(id) {
        if (id === 'skills') progressFills.forEach(f => f.style.width = f.dataset.level + '%');
        if (id === 'pricing') pricingCards.forEach((c, i) => setTimeout(() => c.classList.add('animate'), i * 100));
        if (id === 'contact') {
            const iframe = document.querySelector('.contact-iframe-container');
            if (iframe) iframe.style.opacity = '1';
        }
    }

    function updateScrollButtonVisibility(id) {
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', showScrollButtonSections.includes(id));
        }
    }

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Slider
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        indicators.forEach(i => i.classList.remove('active'));
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    function nextSlide() { showSlide(currentSlide + 1); }
    function prevSlide() { showSlide(currentSlide - 1); }
    function resetSlideInterval() { clearInterval(slideInterval); startSlideShow(); }
    function startSlideShow() { slideInterval = setInterval(nextSlide, slideDuration); }
    function pauseSlideShow() { clearInterval(slideInterval); }

    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetSlideInterval(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetSlideInterval(); });
    indicators.forEach((ind, i) => ind.addEventListener('click', () => { showSlide(i); resetSlideInterval(); }));
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', pauseSlideShow);
        slider.addEventListener('mouseleave', startSlideShow);
    }

    // Pricing tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            pricingContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            activateSectionAnimations('pricing');
        });
    });

    // Currency
    currencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currency = btn.dataset.currency;
            if (currentCurrency === currency) return;
            currencyBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCurrency = currency;
            document.querySelectorAll('.amount').forEach(el => {
                const val = el.dataset[currency.toLowerCase()];
                if (val) el.textContent = val;
            });
        });
    });

    // Initialize
    window.addEventListener('scroll', updateActiveSection);
    startSlideShow();
    updateActiveSection();
    document.querySelectorAll('.contact-iframe-container').forEach(el => el.style.opacity = '1');
});