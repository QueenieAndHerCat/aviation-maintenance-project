// DOM Elements
const backToTopBtn = document.getElementById('backToTop');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const navLinks = document.querySelectorAll('.nav-link');

// Back to Top Button Functionality
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Carousel Functionality
let currentSlide = 0;
let slideInterval;

// Show current slide
function showSlide(index) {
    // Hide all slides
    carouselSlides.forEach(slide => {
        slide.classList.remove('active');
        slide.classList.remove('fade-in');
    });
    
    // Ensure index is within bounds
    if (index < 0) {
        currentSlide = carouselSlides.length - 1;
    } else if (index >= carouselSlides.length) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }
    
    // Show current slide with fade-in animation
    setTimeout(() => {
        carouselSlides[currentSlide].classList.add('active');
        carouselSlides[currentSlide].classList.add('fade-in');
    }, 10);
}

// Next slide function
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Previous slide function
function prevSlide() {
    showSlide(currentSlide - 1);
}

// Start automatic carousel
function startCarousel() {
    slideInterval = setInterval(nextSlide, 4000); // Change slide every 4 seconds
}

// Stop automatic carousel
function stopCarousel() {
    clearInterval(slideInterval);
}

// Event listeners for carousel buttons
prevBtn.addEventListener('click', () => {
    stopCarousel();
    prevSlide();
    startCarousel();
});

nextBtn.addEventListener('click', () => {
    stopCarousel();
    nextSlide();
    startCarousel();
});

// Pause carousel on hover
const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', stopCarousel);
carousel.addEventListener('mouseleave', startCarousel);

// Navigation Links Smooth Scrolling
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100, // Adjust for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// Video Placeholder (Basic Setup)
// Note: For actual video implementation, replace the placeholder with a <video> element
const videoPlaceholder = document.querySelector('.video-placeholder');

// Add click to play placeholder text (for demo purposes)
if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', () => {
        const videoLabel = videoPlaceholder.querySelector('.video-label');
        if (videoLabel) {
            videoLabel.textContent = 'Video Playing...';
            setTimeout(() => {
                videoLabel.textContent = 'Video Insert Position';
            }, 2000);
        }
    });
}

// Section Fade-In Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections for fade-in animation
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// Initialize Page
window.addEventListener('DOMContentLoaded', () => {
    // Show first carousel slide
    showSlide(0);
    
    // Start automatic carousel
    startCarousel();
    
    // Ensure video autoplay works
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        // Try to play video with autoplay
        heroVideo.play().catch(error => {
            console.log('Autoplay prevented, trying to play on user interaction:', error);
            
            // Fallback: Play video on first user interaction
            document.addEventListener('click', () => {
                heroVideo.play().catch(err => {
                    console.log('Playback failed even after user interaction:', err);
                });
            }, { once: true });
            
            // Another fallback: Play video when it becomes visible
            const videoObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        heroVideo.play().catch(err => {
                            console.log('Playback failed when video became visible:', err);
                        });
                        videoObserver.unobserve(heroVideo);
                    }
                });
            });
            
            videoObserver.observe(heroVideo);
        });
    }
});