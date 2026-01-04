document.addEventListener('DOMContentLoaded', () => {
    console.log('DiegoFitt Landing Page Loaded');

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Carousel Logic
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.btn-next');
    const prevButton = document.querySelector('.btn-prev');
    let currentSlideIndex = 0;

    const updateSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    };

    if (nextButton && prevButton) {
        nextButton.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlide(currentSlideIndex);
        });

        prevButton.addEventListener('click', () => {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            updateSlide(currentSlideIndex);
        });
    }

    // Scroll Reveal Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    // --- Instagram Lightbox Logic ---
    const modal = document.getElementById("insta-modal");
    const modalImg = document.getElementById("modal-img");
    const modalLink = document.getElementById("modal-link");
    const closeModal = document.querySelector(".close-modal");

    // Open Modal
    document.querySelectorAll('.insta-post').forEach(post => {
        post.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent opening link directly

            const videoSrc = this.getAttribute('data-video');
            const bgImage = this.style.backgroundImage;

            if (videoSrc) {
                // Check if it's an Instagram link
                if (videoSrc.includes('instagram.com')) {
                    // Instagram Embed
                    modalImg.style.display = 'none';
                    if (document.getElementById('modal-video')) {
                        document.getElementById('modal-video').style.display = 'none';
                        document.getElementById('modal-video').pause();
                    }

                    const modalIframe = document.getElementById('modal-iframe');
                    modalIframe.style.display = 'block';

                    // Convert URL to Embed URL
                    // Remove query params first
                    let cleanUrl = videoSrc.split('?')[0];
                    if (!cleanUrl.endsWith('/')) {
                        cleanUrl += '/';
                    }
                    modalIframe.src = cleanUrl + 'embed';

                } else {
                    // Standard Video (MP4)
                    modalImg.style.display = 'none';
                    const modalIframe = document.getElementById('modal-iframe');
                    if (modalIframe) {
                        modalIframe.style.display = 'none';
                        modalIframe.src = "";
                    }

                    const modalVideo = document.getElementById('modal-video');
                    modalVideo.style.display = 'block';
                    modalVideo.src = videoSrc;
                    modalVideo.play();
                }
            } else {
                // It's an image
                const modalVideo = document.getElementById('modal-video');
                const modalIframe = document.getElementById('modal-iframe');

                if (modalVideo) {
                    modalVideo.style.display = 'none';
                    modalVideo.pause();
                    modalVideo.src = "";
                }
                if (modalIframe) {
                    modalIframe.style.display = 'none';
                    modalIframe.src = "";
                }

                modalImg.style.display = 'block';

                if (bgImage) {
                    modalImg.src = bgImage.slice(5, -2); // Remove 'url("' and '")'
                }
            }

            // Set the original link to the "Ver en Instagram" button
            modalLink.href = this.href;

            modal.classList.add("show");
        });
    });

    // Close Modal (X button)
    closeModal.addEventListener('click', () => {
        const modalVideo = document.getElementById('modal-video');
        const modalIframe = document.getElementById('modal-iframe');

        if (modalVideo) {
            modalVideo.pause();
            modalVideo.src = "";
        }
        if (modalIframe) {
            modalIframe.src = "";
        }
        modal.classList.remove("show");
    });

    // Close Modal (Click Outside)
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            const modalVideo = document.getElementById('modal-video');
            const modalIframe = document.getElementById('modal-iframe');

            if (modalVideo) {
                modalVideo.pause();
                modalVideo.src = "";
            }
            if (modalIframe) {
                modalIframe.src = "";
            }
            modal.classList.remove("show");
        }
    });
    // --- About Me Carousel Logic ---
    const aboutSlides = document.querySelectorAll('.about-slide');
    let currentAboutSlide = 0;

    if (aboutSlides.length > 0) {
        setInterval(() => {
            aboutSlides[currentAboutSlide].classList.remove('active');
            currentAboutSlide = (currentAboutSlide + 1) % aboutSlides.length;
            aboutSlides[currentAboutSlide].classList.add('active');
        }, 3000); // Change image every 3 seconds
    }
});
