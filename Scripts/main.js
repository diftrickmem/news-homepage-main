const btnOpen = document.getElementById('menu-open');
const btnClose = document.getElementById('menu-close');
const navMenu = document.getElementById('nav-menu');
const overlay = document.getElementById('overlay');

// Функція для відкриття меню
btnOpen.addEventListener('click', () => {
    navMenu.classList.remove('hidden');
    btnClose.classList.remove('hidden');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Забороняємо скрол фону
});

// Функція для закриття меню
const closeMenu = () => {
    navMenu.classList.add('hidden');
    overlay.classList.add('hidden');    
    btnClose.classList.add('hidden');
    document.body.style.overflow = 'auto'; // Повертаємо скрол
};

btnClose.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu); // Закриття при кліку на фон