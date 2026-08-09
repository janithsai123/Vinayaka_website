document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate Hamburger
        hamburger.classList.toggle('toggle');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Sticky Navbar on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Donation Modal Logic
    const modal = document.getElementById('donation-modal');
    const donateBtn = document.getElementById('donate-btn');
    const closeModal = document.querySelector('.close-modal');

    // Open Modal
    donateBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default link behavior if inside a tag
        modal.classList.add('show');
    });

    // Close Modal via Button
    closeModal.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // Close Modal by clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Countdown Timer Logic
    // Set the date for Vinayaka Chavithi (Example: September 15, 2026 00:00:00)
    // You can update this date to the actual festival date
    const festivalDate = new Date('September 15, 2026 00:00:00').getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = festivalDate - now;

        if (distance < 0) {
            // Festival has started or passed
            document.getElementById('countdown').innerHTML = "<h2>The Festival has Begun!</h2>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    };

    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call

    // Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15 // Trigger when 15% of the element is visible
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryImages = document.querySelectorAll('.card-image img');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.classList.add('show');
            lightboxImg.src = img.src;
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('show');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
        }
    });

    // Music Player Logic
    const musicPlayerBtn = document.getElementById('music-player');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    musicPlayerBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicPlayerBtn.innerHTML = '▶';
            musicPlayerBtn.classList.remove('playing');
        } else {
            // Attempt to play (browsers may block if no user interaction, but this is a click so it's safe)
            bgMusic.play().then(() => {
                musicPlayerBtn.innerHTML = '⏸';
                musicPlayerBtn.classList.add('playing');
            }).catch(e => {
                console.error("Audio playback failed: ", e);
            });
        }
        isPlaying = !isPlaying;
    });

});
