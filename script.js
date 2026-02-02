(function() { 
    emailjs.init("zqzWlfCwQ218Ldk4r"); 
})();

// --- Navigation Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const btp = document.getElementById('backToTop');
    
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    
    if (window.scrollY > 500) btp.style.display = 'flex';
    else btp.style.display = 'none';
});

// --- Back to Top Action ---
document.getElementById('backToTop').onclick = () => window.scrollTo(0,0);

// --- Mobile Menu Toggle ---
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

function closeMobileNav() {
    navLinks.classList.remove('active');
    navLinks.setAttribute('aria-hidden', 'true');
    mobileToggle.setAttribute('aria-expanded', 'false');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    }
    mobileToggle.focus();
}

function openMobileNav() {
    navLinks.classList.add('active');
    navLinks.setAttribute('aria-hidden', 'false');
    mobileToggle.setAttribute('aria-expanded', 'true');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
    // focus first link for keyboard users
    const firstLink = navLinks.querySelector('a');
    if (firstLink) firstLink.focus();
}

mobileToggle.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) closeMobileNav();
    else openMobileNav();
});

// Close mobile nav when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        closeMobileNav();
    });
});

// Close mobile nav with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'Esc') {
        if (navLinks.classList.contains('active')) closeMobileNav();
    }
});

// --- Intersection Observer for Reveals ---
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
    observer.observe(el);
});

// --- Contact Form Handling ---
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formMessage = document.getElementById('form-message');
const originalBtnHTML = submitBtn.innerHTML;
const honeypot = document.getElementById('hp_field');
// record page load time to detect too-fast submissions
form.dataset.loadedAt = Date.now();

// Download CV fallback (checks availability)
const downloadLink = document.getElementById('download-cv');
if (downloadLink) {
    downloadLink.addEventListener('click', async (e) => {
        try {
            const res = await fetch(downloadLink.href, { method: 'HEAD' });
            if (!res.ok) {
                // If file not found, open in new tab instead of direct download
                e.preventDefault();
                window.open(downloadLink.href, '_blank');
            }
        } catch (err) {
            // network error - allow default behavior
        }
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Honeypot spam detection
    if (honeypot && honeypot.value.trim() !== '') {
        console.warn('Spam detected - honeypot filled.');
        return;
    }

    // Time-based check (prevent automated quick submissions)
    if (Date.now() - Number(form.dataset.loadedAt || 0) < 2000) {
        console.warn('Spam detected - form submitted too quickly.');
        formMessage.style.display = 'block';
        formMessage.style.color = '#ef4444';
        formMessage.innerText = 'Failed to send message.';
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    emailjs.sendForm('service_blqdvmp', 'template_jgv2efa', this)
        .then(() => {
            formMessage.style.display = 'block';
            formMessage.style.color = '#10b981';
            formMessage.innerText = 'Message sent successfully! ✨';
            formMessage.focus();
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            setTimeout(() => { formMessage.style.display = 'none'; }, 5000);
        }, (error) => {
            formMessage.style.display = 'block';
            formMessage.style.color = '#ef4444';
            formMessage.innerText = 'Failed to send message.';
            formMessage.focus();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
        });
});