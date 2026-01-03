/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    
    // ... [Navigation Logic] ...
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => mobileMenu.classList.add('active'));
    }
    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', () => mobileMenu.classList.remove('active'));
    }

    // ... [Carousel Logic] ...
    const track = document.querySelector('.carousel-track');
    if (track) {
        const dots = document.querySelectorAll('.carousel-indicators .dot');
        let autoPlayInterval;
        const updateDots = () => {
            const slideWidth = track.offsetWidth;
            const currentSlideIndex = Math.round(track.scrollLeft / slideWidth);
            dots.forEach((dot, index) => {
                if (index === currentSlideIndex) dot.classList.add('active');
                else dot.classList.remove('active');
            });
        };
        track.addEventListener('scroll', updateDots);
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                track.scrollTo({ left: track.offsetWidth * index, behavior: 'smooth' });
            });
        });
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(() => {
                const maxScroll = track.scrollWidth - track.clientWidth;
                if (track.scrollLeft >= maxScroll - 10) track.scrollTo({ left: 0, behavior: 'smooth' });
                else track.scrollBy({ left: track.offsetWidth, behavior: 'smooth' });
            }, 3000); 
        };
        track.addEventListener('touchstart', () => clearInterval(autoPlayInterval));
        track.addEventListener('touchend', startAutoPlay);
        startAutoPlay();
    }

    // ... [Product Logic] ...
    const productImg = document.querySelector('.main-image img');
    if (productImg) {
        const colorBtns = document.querySelectorAll('.color-dot');
        const prevBtn = document.querySelector('.nav-arrow.left');
        const nextBtn = document.querySelector('.nav-arrow.right');
        const shirtImages = ['assets/shirt-placeholder.png', 'assets/shirt-red.png', 'assets/shirt-blue.png'];
        let currentImageIndex = 0;
        colorBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                colorBtns.forEach(b => b.style.border = 'none');
                btn.style.border = '2px solid #333';
                if (shirtImages[index]) {
                    currentImageIndex = index;
                    productImg.src = shirtImages[currentImageIndex];
                }
            });
        });
        const changeProductImage = (direction) => {
            if (direction === 'next') {
                currentImageIndex++;
                if (currentImageIndex >= shirtImages.length) currentImageIndex = 0;
            } else {
                currentImageIndex--;
                if (currentImageIndex < 0) currentImageIndex = shirtImages.length - 1;
            }
            productImg.src = shirtImages[currentImageIndex];
        };
        if (nextBtn) nextBtn.addEventListener('click', () => changeProductImage('next'));
        if (prevBtn) prevBtn.addEventListener('click', () => changeProductImage('prev'));
    }

    // ... [Counter Logic] ...
    const counterSection = document.getElementById('counterSection');
    const countElement = document.querySelector('.count-up');
    let hasAnimated = false; 
    if (counterSection && countElement) {
        const animateCounter = () => {
            const target = +countElement.getAttribute('data-target'); 
            const duration = 2000; 
            const increment = target / (duration / 16); 
            let current = 0;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    countElement.innerText = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCount);
                } else {
                    countElement.innerText = target.toLocaleString();
                }
            };
            updateCount();
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    animateCounter();
                    hasAnimated = true; 
                }
            });
        }, { threshold: 0.1 }); 
        observer.observe(counterSection);
    }

    // ... [Scroll Reveal Logic] ...
    // Updated to include Footer in the animation
    const allSections = document.querySelectorAll('section, footer');
    const revealSection = (entries, observer) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); 
            observer.unobserve(entry.target); 
        }
    };
    const sectionObserver = new IntersectionObserver(revealSection, {
        root: null,
        threshold: 0.15, 
    });
    allSections.forEach(section => {
        sectionObserver.observe(section);
    });

});