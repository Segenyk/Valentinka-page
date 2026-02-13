document.addEventListener('DOMContentLoaded', function() {
    const mainHeart = document.getElementById('main-heart');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const responseMessage = document.getElementById('response-message');
    const heartsWrapper = document.getElementById('hearts-wrapper');
    const sender = document.getElementById('sender');
    const photoContainer = document.getElementById('photo-container');
    const coupleImage = document.getElementById('couple-image');
    const canvas = document.getElementById('confetti-canvas');
    
    // Функция запуска конфетти
    function launchConfetti() {
        const myConfetti = confetti.create(canvas, {
            resize: true,
            useWorker: true
        });
        
        // Несколько эффектов конфетти
        myConfetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        // Сердечки конфетти
        setTimeout(() => {
            myConfetti({
                particleCount: 50,
                spread: 100,
                scalar: 1.5,
                shapes: ['heart'],
                origin: { y: 0.6 }
            });
        }, 250);
        
        // Еще конфетти с разных сторон
        setTimeout(() => {
            myConfetti({
                particleCount: 100,
                angle: 60,
                spread: 80,
                origin: { x: 0 }
            });
            
            myConfetti({
                particleCount: 100,
                angle: 120,
                spread: 80,
                origin: { x: 1 }
            });
        }, 500);
    }
    
    // Анимация главного сердца при клике с конфетти
    mainHeart.addEventListener('click', function() {
        mainHeart.style.transform = 'scale(1.5)';
        mainHeart.style.color = '#ff1744';
        
        // Запускаем конфетти
        launchConfetti();
        
        setTimeout(() => {
            mainHeart.style.transform = 'scale(1)';
            mainHeart.style.color = '#ff4081';
        }, 300);
        
        // Добавляем маленькие сердечки
        addFloatingHearts(5);
    });
    
    // Обработка клика на фото (увеличивает фото)
    photoContainer.addEventListener('click', function() {
        // Создаем модальное окно для увеличенного фото
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            cursor: pointer;
        `;
        
        const enlargedImg = document.createElement('img');
        enlargedImg.src = coupleImage.src;
        enlargedImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
            border-radius: 10px;
            box-shadow: 0 0 30px rgba(255, 255, 255, 0.2);
        `;
        
        modal.appendChild(enlargedImg);
        document.body.appendChild(modal);
        
        // Закрытие модального окна по клику
        modal.addEventListener('click', function() {
            modal.remove();
        });
        
        // Запускаем немного конфетти при просмотре фото
        launchConfetti();
    });
    
    // Обработка кнопки "Да" с конфетти
    yesBtn.addEventListener('click', function() {
        responseMessage.textContent = "Ура! Ты сделала мой день самым счастливым! 😊💕";
        responseMessage.style.display = 'block';
        yesBtn.style.transform = 'scale(1.1)';
        yesBtn.style.backgroundColor = '#2e7d32';
        
        // Запускаем масштабный конфетти-салют
        launchConfetti();
        
        // Добавляем много сердечек
        addFloatingHearts(30);
        
        // Прячем кнопку "Нет"
        noBtn.style.display = 'none';
        
        // Меняем подпись
        sender.innerHTML = "С любовью, твой Вовка ❤️<br><small>и теперь твоя валентинка!</small>";
        
        // Анимация сердца
        mainHeart.classList.remove('pulse');
        setTimeout(() => {
            mainHeart.classList.add('pulse');
        }, 10);
        
        // Можно сменить фото на более романтичное
        coupleImage.src = "https://images.unsplash.com/photo-1529255484355-cb73c33c04bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
        document.querySelector('.photo-caption').textContent = "Теперь мы валентинки! 💕";
    });
    
    // Обработка кнопки "Нет" - она будет "убегать" от курсора
    noBtn.addEventListener('mouseover', function() {
        const containerWidth = document.querySelector('.container').offsetWidth;
        const containerHeight = document.querySelector('.container').offsetHeight;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;
        
        // Генерируем случайные координаты в пределах контейнера
        const randomX = Math.floor(Math.random() * (containerWidth - btnWidth));
        const randomY = Math.floor(Math.random() * (containerHeight - btnHeight - 100));
        
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        
        // Меняем текст иногда
        const messages = [
            "Нет 😢", 
            "Точно нет, Даринка?", 
            "Может передумаешь?", 
            "Подумай еще, пожалуйста!", 
            "Я буду очень грустить...",
            "Давай вместе подумаем!",
            "Это же я, Вовка!"
        ];
        noBtn.textContent = messages[Math.floor(Math.random() * messages.length)];
    });
    
    // Функция для добавления плавающих сердечек
    function addFloatingHearts(count) {
        const heartIcons = ['❤️', '💖', '💕', '💗', '💓', '💞', '💝'];
        
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.classList.add('small-heart');
            heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDelay = `${Math.random() * 3}s`;
            
            heartsWrapper.appendChild(heart);
            
            // Удаляем сердечко через 5 секунд
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 5000);
        }
    }
    
    // Добавляем несколько сердечек при загрузке
    addFloatingHearts(10);
    
    // Запускаем немного конфетти при загрузке страницы
    setTimeout(launchConfetti, 1000);
    
    // Можно изменить имя, кликнув на подпись
    sender.addEventListener('click', function() {
        const name = prompt("Введите ваше имя (или оставьте как есть):", "Вовка");
        if (name && name.trim() !== "") {
            sender.innerHTML = `С любовью, ${name.trim()} ❤️`;
        }
    });
    
    // Добавляем CSS для анимации исчезновения сообщения
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        }
    `;
    document.head.appendChild(style);
});