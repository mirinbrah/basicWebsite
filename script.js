// Находим нужные элементы страницы, 
const magicButton = document.getElementById('magic-button');
const heading = document.getElementById('main-heading');

// Создаем "переключатель" или "память".
// По умолчанию магия выключена (false).
let isMagicActive = false; //Булевая переменная 

// Исходный цвет фона из нашего CSS файла
const originalColor = '#e0f7fa';
// Новый, "волшебный" цвет
const magicColor = '#fffde7';


// Вешаем слушатель клика на кнопку
magicButton.addEventListener('click', function() {

    // Теперь мы задаем вопрос: "Магия сейчас включена?"

    if (isMagicActive === false) {
        // Если НЕТ (выключена), то мы ее включаем:
        
        // 1. Меняем фон на волшебный
        document.body.style.backgroundColor = magicColor;
        // 2. Меняем текст заголовка
        heading.textContent = 'Ты сотворил магию!';
        
        // 3. И самое главное: ПЕРЕКЛЮЧАЕМ нашу память в положение "включено"
        isMagicActive = true;

    } else {
        // А если ДА (уже включена), то мы ее выключаем:

        // 1. Возвращаем фон к исходному цвету
        document.body.style.backgroundColor = originalColor;
        // 2. Меняем текст обратно
        heading.textContent = 'Магия исчезла... Нажми еще раз!';

        // 3. И ПЕРЕКЛЮЧАЕМ нашу память обратно в положение "выключено"
        isMagicActive = false;
    }
    
});