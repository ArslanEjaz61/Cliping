// ============================================
// ZAVERSE - JavaScript (Shared Logic)
// ============================================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// --- Mobile menu toggle ---
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

// --- FAQ Toggle ---
function toggleFaq(button) {
    const faqItem = button.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');

    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle current
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// --- Scroll Animations (Intersection Observer) ---
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animatable elements
document.addEventListener('DOMContentLoaded', () => {
    // Add animate-on-scroll class to elements
    const animateElements = document.querySelectorAll(
        '.step-card, .industry-tag, .comparison-card, .faq-item, .cta-content'
    );

    animateElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        el.style.transitionDelay = `${index * 0.05}s`;
        observer.observe(el);
    });

    // Also observe section titles
    document.querySelectorAll('.section-title, .section-subtitle').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
});

// --- Smooth anchor scrolling with offset ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            const offset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// --- Pause marquee on hover ---
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
        marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
        marqueeTrack.style.animationPlayState = 'running';
    });
}

// --- Live Timezone Clock Update ---
const timezoneOffsets = {
    'Pakistan, Maldives Time': 5,
    'Pacific Time - US & Canada': -8,
    'Mountain Time - US & Canada': -7,
    'Central Time - US & Canada': -6,
    'Eastern Time - US & Canada': -5,
    'Atlantic Time - Canada': -4,
    'Newfoundland Time': -3.5,
    'Brasilia Time': -3,
    'Argentina Time': -3,
    'Greenwich Mean Time': 0,
    'Western European Time': 0,
    'Central European Time': 1,
    'Eastern European Time': 2,
    'Moscow Time': 3,
    'Gulf Standard Time': 4,
    'India Standard Time': 5.5,
    'Bangladesh Time': 6,
    'Indochina Time': 7,
    'China Standard Time': 8,
    'Singapore Time': 8,
    'Japan Standard Time': 9,
    'Korea Standard Time': 9,
    'Australian Eastern Time': 11,
    'New Zealand Time': 13,
    'Hawaii Time': -10,
    'Alaska Time': -9
};

function formatTime12h(date) {
    let hours = date.getUTCHours();
    let minutes = date.getUTCMinutes();
    let ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    if (hours === 0) hours = 12;
    return hours + ':' + (minutes < 10 ? '0' : '') + minutes + ampm;
}

function updateTimezones() {
    const select = document.querySelector('.tz-select');
    if (!select) return;

    const now = new Date();

    Array.from(select.options).forEach(option => {
        const text = option.textContent;
        const nameMatch = text.match(/^(.+?)\s*\(/);
        if (!nameMatch) return;

        const tzName = nameMatch[1].trim();
        const offset = timezoneOffsets[tzName];
        if (offset === undefined) return;

        const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
        const tzDate = new Date(utcMs + (offset * 3600000));
        const timeStr = formatTime12h(tzDate);

        option.textContent = tzName + ' (' + timeStr + ')';
    });
}

// Update immediately, then every 30 seconds
updateTimezones();
setInterval(updateTimezones, 30000);
