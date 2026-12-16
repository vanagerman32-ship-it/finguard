// Подсчет кликов по любому элементу страницы
let clickCount = 0;

document.addEventListener("click", function () {
    clickCount++;
    document.getElementById("click-count").textContent = clickCount;
    console.log("Количество кликов: " + clickCount);
});

// 1. Изменение текстового содержимого и значения поля
const nameInput = document.getElementById("name-input");
const demoHeading = document.getElementById("demo-heading");

document.getElementById("change-text-btn").addEventListener("click", function () {
    const name = nameInput.value.trim();
    demoHeading.textContent = name
        ? `Отлично, ${name}! Ваш финансовый план готов к работе.`
        : "Введите имя, чтобы персонализировать сообщение.";
    nameInput.value = name || "Инвестор";
});

// 2. Переключение реакции с помощью одного изображения
const reactionButton = document.getElementById("reaction-btn");
const reactionImage = document.getElementById("reaction-image");
const reactionStatus = document.getElementById("reaction-status");
let isLiked = false;

reactionButton.addEventListener("click", function () {
    isLiked = !isLiked;
    reactionImage.classList.toggle("is-disliked", !isLiked);
    reactionImage.alt = isLiked ? "Лайк" : "Дизлайк";
    reactionImage.title = isLiked ? "Поставить дизлайк" : "Поставить лайк";
    reactionButton.setAttribute("aria-label", reactionImage.title);
    reactionButton.setAttribute("aria-pressed", String(isLiked));
    reactionStatus.textContent = isLiked ? "Вам нравится!" : "Оценка отменена";
});

// 3. Переключение цветовой схемы через classList
const themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    const darkEnabled = document.body.classList.contains("dark-theme");
    themeButton.textContent = darkEnabled ? "Включить светлую тему" : "Включить тёмную тему";
});

// 4. Изменение положения элемента через left
const moveSquare = document.getElementById("move-square");
const moveButton = document.getElementById("move-btn");
let squareMoved = false;

moveButton.addEventListener("click", function () {
    squareMoved = !squareMoved;
    moveSquare.style.left = squareMoved ? "calc(100% - 46px)" : "0";
    moveButton.textContent = squareMoved ? "Вернуть квадрат" : "Переместить квадрат";
});

// 5. Управление состоянием: hidden и disabled
const messageCheckbox = document.getElementById("toggle-message");
const stateMessage = document.getElementById("state-message");
const disableCheckbox = document.getElementById("disable-action");
const stateActionButton = document.getElementById("state-action-btn");

messageCheckbox.addEventListener("change", function () {
    stateMessage.hidden = !messageCheckbox.checked;
});

disableCheckbox.addEventListener("change", function () {
    stateActionButton.disabled = disableCheckbox.checked;
    stateActionButton.textContent = stateActionButton.disabled ? "Кнопка заблокирована" : "Активная кнопка";
});

stateActionButton.addEventListener("click", function () {
    stateActionButton.textContent = "Нажатие выполнено!";
});
