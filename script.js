// Seteaza data evenimentului (35 de zile de acum) // Timer-ul
const countdownDate = new Date();
countdownDate.setDate(countdownDate.getDate() + 35);

function updateCountdown() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
        return;
    }

    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = days;
    hoursEl.innerText = hours;
    minutesEl.innerText = minutes;
    secondsEl.innerText = seconds;

    if (distance < 0) {
        const countdownEl = document.getElementById("countdown");
        if (countdownEl) {
            countdownEl.innerHTML = "FESTIVALUL A ÎNCEPUT!";
        }
        clearInterval(countdownInterval);
    }
}

let countdownInterval;
if (document.getElementById("days") && document.getElementById("hours") && 
    document.getElementById("minutes") && document.getElementById("seconds")) {
    countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
}

// Meniul Hamburger
function initHamburgerMenu() {
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const closeBtn = document.querySelector('.mobile-menu-close');
    
    if (!hamburgerBtn || !mobileMenuOverlay) {
        console.log('Hamburger menu elements not found');
        return; 
    }

    function openMenu() {
        hamburgerBtn.classList.add('active');
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    hamburgerBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        openMenu();
    };

    if (closeBtn) {
        closeBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeMenu();
        };
    }

    mobileMenuOverlay.onclick = function(e) {
        if (e.target === mobileMenuOverlay) {
            closeMenu();
        }
    };

    const menuLinks = mobileMenuOverlay.querySelectorAll('nav ul li a');
    menuLinks.forEach(link => {
        link.onclick = function() {
            closeMenu();
        };
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHamburgerMenu);
} else {
    initHamburgerMenu();
}

setTimeout(initHamburgerMenu, 100);