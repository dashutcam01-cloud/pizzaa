// Мобильное меню
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Анимация при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Наблюдаем за элементами с анимацией
document.querySelectorAll('.fade-in, .section, .link-card, .stat-card').forEach(el => {
    observer.observe(el);
});

// Форма заказа
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Получаем данные формы
        const formData = new FormData(this);
        const orderData = Object.fromEntries(formData);
        
        // Имитация отправки
        const submitBtn = this.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Спасибо за заказ! Мы свяжемся с вами в ближайшее время.');
            orderForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Динамическое обновление суммы заказа
const priceElement = document.getElementById('orderTotal');
const albumSelect = document.getElementById('album');
const quantityInput = document.getElementById('quantity');

if (priceElement && albumSelect && quantityInput) {
    const prices = {
        'kitchen': 799,
        'earth': 899,
        'zavtra': 999,
        'events': 1099,
        'sugar': 1199,
        'indigo': 499,
        'collection': 2999
    };
    
    function updateTotal() {
        const album = albumSelect.value;
        const quantity = parseInt(quantityInput.value) || 1;
        const price = prices[album] || 0;
        const total = price * quantity;
        
        priceElement.textContent = `${total} руб.`;
    }
    
    albumSelect.addEventListener('change', updateTotal);
    quantityInput.addEventListener('input', updateTotal);
    
    // Инициализация
    updateTotal();
}

// Слайдер для фотографий (если понадобится)
let currentSlide = 0;

function initSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Автопрокрутка
    setInterval(nextSlide, 5000);
    showSlide(currentSlide);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    initSlider();
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Анимация счетчиков
    const counters = document.querySelectorAll('.stat-card h3');
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : '');
        }, 20);
    });
});