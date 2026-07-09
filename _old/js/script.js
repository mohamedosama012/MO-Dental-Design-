document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const toggle = document.getElementById("theme-toggle");
    
    // Check local storage or system preference
    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const storedTheme = localStorage.getItem("theme");
    
    if (storedTheme === "light" || (!storedTheme && !prefersDarkScheme.matches)) {
        document.body.classList.replace("dark", "light");
    } else {
        document.body.classList.add("dark");
    }

    toggle.onclick = () => {
        if (document.body.classList.contains("dark")) {
            document.body.classList.replace("dark", "light");
            localStorage.setItem("theme", "light");
        } else {
            // First time switching to dark or if light is currently present
            if(document.body.classList.contains("light")) {
                document.body.classList.replace("light", "dark");
            } else {
                document.body.classList.add("dark");
            }
            localStorage.setItem("theme", "dark");
        }
    };

    // Scroll Animation Logic
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                // Optional: stop observing once it's shown
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll(".hidden");
    sections.forEach(section => {
        observer.observe(section);
    });

    // Mobile specific fixes: ensure the hero section animates on load
    setTimeout(() => {
        const hero = document.getElementById('hero');
        if(hero && hero.classList.contains('hidden')) {
            hero.classList.add('show');
        }
    }, 100);
});

// Gallery Toggle Logic
function toggleGallery(galleryId) {
    const gallery = document.getElementById(galleryId);
    if(gallery.style.display === "block") {
        gallery.style.display = "none";
        gallery.style.opacity = "0";
    } else {
        gallery.style.display = "block";
        setTimeout(() => gallery.style.opacity = "1", 10);
    }
}

// Lightbox Logic
let currentGallery = [];
let currentIndex = 0;

function openLightbox(imgElement, galleryId) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    
    // Get all images in the gallery
    const gallery = document.getElementById(galleryId);
    currentGallery = Array.from(gallery.querySelectorAll('.gallery-thumb'));
    currentIndex = currentGallery.indexOf(imgElement);
    
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scroll
}

function updateLightbox() {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const currentImg = currentGallery[currentIndex];
    
    lightboxImg.src = currentImg.src;
    lightboxCaption.innerText = currentImg.alt;
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function closeLightboxOnBg(event) {
    if (event.target.id === 'lightbox' || event.target.className === 'lightbox-nav') {
        // Nav buttons handle themselves, but background click should close
        if (event.target.id === 'lightbox') closeLightbox();
    }
}

function lightboxNav(dir) {
    currentIndex += dir;
    if (currentIndex < 0) currentIndex = currentGallery.length - 1;
    if (currentIndex >= currentGallery.length) currentIndex = 0;
    updateLightbox();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
    if (e.key === 'Escape') closeLightbox();
});
