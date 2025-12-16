document.addEventListener('DOMContentLoaded', function () {
    
    // 1. Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 60
        });
    }

    // 2. Swiper Config
    if (typeof Swiper !== 'undefined') {
        // Main Products Swiper
        var swiper = new Swiper(".mySwiper", {
            slidesPerView: 1.2,
            spaceBetween: 15,
            navigation: {
                nextEl: ".swiper-next",
                prevEl: ".swiper-prev",
            },
            breakpoints: {
                576: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 25 },
                1024: { slidesPerView: 4, spaceBetween: 30 },
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            }
        });

        // Cases Swiper (New)
        var caseSwiper = new Swiper(".caseSwiper", {
            slidesPerView: 1.2,
            spaceBetween: 15,
            navigation: {
                nextEl: ".case-next",
                prevEl: ".case-prev",
            },
            breakpoints: {
                576: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 25 },
                1024: { slidesPerView: 4, spaceBetween: 30 },
            },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            }
        });
    }

    // 3. Countdown Timer
    const countdownDate = new Date().getTime() + (12 * 60 * 60 * 1000) + (45 * 60 * 1000); 

    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const hElem = document.getElementById("hours");
        const mElem = document.getElementById("minutes");
        const sElem = document.getElementById("seconds");

        if(hElem) hElem.innerHTML = hours < 10 ? "0" + hours : hours;
        if(mElem) mElem.innerHTML = minutes < 10 ? "0" + minutes : minutes;
        if(sElem) sElem.innerHTML = seconds < 10 ? "0" + seconds : seconds;

        if (distance < 0) {
            clearInterval(timer);
            const cdElem = document.getElementById("countdown");
            if(cdElem) cdElem.innerHTML = "EXPIRED";
        }
    }, 1000);

    // 4. Hero Carousel Animation Reset (Smart Slider Style)
    const carouselElement = document.getElementById('heroCarousel');
    if (carouselElement) {
        carouselElement.addEventListener('slid.bs.carousel', function (event) {
            // Find active slide
            const activeSlide = event.target.querySelector('.carousel-item.active');
            if(!activeSlide) return;
            
            const elementsToAnimate = activeSlide.querySelectorAll('.slide-element');

            // Force reflow/reset to replay animation
            elementsToAnimate.forEach((element) => {
                element.style.animation = 'none';
                element.offsetHeight; /* trigger reflow */
                element.style.animation = null; 
            });
        });
    }
});
