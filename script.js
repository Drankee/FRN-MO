// ===== TIME DISPLAY (UTC-6) =====
function updateTime() {
    const now = new Date();
    // Convert to UTC-6 (Central Time)
    const utc6Time = new Date(now.getTime() - (6 * 60 * 60 * 1000));
    const timeStr = utc6Time.toLocaleTimeString('ru-RU', { 
        hour12: false,
        timeZone: 'UTC'
    });
    const el = document.getElementById('time-display');
    if (el) el.textContent = timeStr + ' UTC-6';
}
setInterval(updateTime, 1000);
updateTime();

// ===== NAVIGATION =====
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const targetSection = this.dataset.section;

        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(targetSection);
        if (target) {
            target.classList.add('active');
            if (targetSection === 'home') {
                animateCounters();
            }
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);

            counter.textContent = current.toLocaleString('ru-RU');

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toLocaleString('ru-RU');
            }
        }

        requestAnimationFrame(update);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateCounters, 300);
});

// ===== PROGRESS BAR ANIMATION =====
function animateProgressBars() {
    document.querySelectorAll('.card-progress').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateProgressBars, 500);
});

// ===== GLITCH EFFECT =====
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

    function glitchText() {
        let iterations = 0;
        const interval = setInterval(() => {
            heroTitle.textContent = originalText
                .split('')
                .map((char, index) => {
                    if (index < iterations) return originalText[index];
                    if (char === ' ') return ' ';
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            if (iterations >= originalText.length) {
                clearInterval(interval);
                heroTitle.textContent = originalText;
            }
            iterations += 1/3;
        }, 30);
    }

    setTimeout(glitchText, 800);
    setInterval(glitchText, 15000);
}

// ===== TYPING STATUS =====
const statusText = document.querySelector('.status-text');
if (statusText) {
    const texts = ['СИСТЕМА АКТИВНА', 'СВЯЗЬ СТАБИЛЬНА', 'МОНИТОРИНГ...'];
    let textIndex = 0;

    function typeText() {
        const text = texts[textIndex];
        let i = 0;
        statusText.textContent = '';

        const typeInterval = setInterval(() => {
            statusText.textContent += text[i];
            i++;
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    textIndex = (textIndex + 1) % texts.length;
                    typeText();
                }, 4000);
            }
        }, 80);
    }

    setTimeout(typeText, 2000);
}

// ===== SCROLL REVEAL =====
function revealOnScroll() {
    const elements = document.querySelectorAll('.info-card, .tech-card, .term, .pmc-section');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 50;
        if (isVisible) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

document.querySelectorAll('.info-card, .tech-card, .term, .pmc-section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

window.addEventListener('scroll', revealOnScroll);
document.addEventListener('DOMContentLoaded', revealOnScroll);

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    const navBtns = document.querySelectorAll('.nav-btn');
    const activeIndex = Array.from(navBtns).findIndex(btn => btn.classList.contains('active'));

    if (e.key === 'ArrowRight' && activeIndex < navBtns.length - 1) {
        navBtns[activeIndex + 1].click();
    } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        navBtns[activeIndex - 1].click();
    }
});

// ===== CONSOLE EASTER EGG =====
console.log('%c МИНИСТЕРСТВО ОБОРОНЫ СРН ', 'background: #1a3a1a; color: #c9a84c; font-size: 20px; font-family: monospace; padding: 10px;');
console.log('%c [УРОВЕНЬ ДОСТУПА: ОБЩИЙ] ', 'color: #606050; font-family: monospace;');
console.log('%c Система защищена. Несанкционированный доступ преследуется по закону СРН. ', 'color: #8a2a2a; font-family: monospace;');