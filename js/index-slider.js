// находим контейнер-ленту, внутри которой лежат все слайды
const slides = document.querySelector('.numbers-slides');
// коллекция самих слайдов (NodeList, похож на массив)
const slideElements = document.querySelectorAll('.numbers-slide');
// кнопки «Назад» и «Вперёд» (если есть)
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

const slideCount = slideElements.length;   // общее количество слайдов
let   currentIndex = 0;                    // номер текущего (видимого) слайда

// вычисляем реальную ширину одного слайда прямо сейчас
const getSlideWidth = () => {
  const first = slideElements[0];     // берём первый слайд
  if (!first) return 0;               // страхуемся на случай пустого слайдера
  const style = window.getComputedStyle(first);   // все применённые CSS-стили
  // offsetWidth = ширина контента + padding + border
  // margin берём отдельно, потому что offsetWidth её не включает
  return first.offsetWidth +
         parseInt(style.marginLeft  || 0) +
         parseInt(style.marginRight || 0);
};

// переход к любому слайду по его номеру
const goToSlide = (index) => {
  // (index + slideCount) % slideCount  →  «кольцевой» переход:
  // отрицательные индексы уходят в конец, а >= slideCount — в начало
  const norm = (index + slideCount) % slideCount;
  currentIndex = norm;                     // запоминаем новый активный слайд
  const offset = currentIndex * getSlideWidth(); // сколько пикселей сдвинуть ленту
  // применяем трансформацию: отрицательный translateX двигает всю ленту влево
  slides.style.transform = `translateX(-${offset}px)`;
};

/* ----------  кнопки  ---------- */
// левая кнопка → текущий номер минус 1
prevButton?.addEventListener('click', () => goToSlide(currentIndex - 1));
// правая кнопка → текущий номер плюс 1
nextButton?.addEventListener('click', () => goToSlide(currentIndex + 1));
// оператор «?.» (optional chaining) защитит от ошибки, если кнопок не нашлось

/* ----------  touch-свайп  ---------- */
const SWIPE_THRESHOLD = 40;   // минимальный путь в пикселях, чтобы считать жест свайпом
let touchStartX = 0;          // координата пальца в момент касания

// фиксируем, где именно пользователь коснулся экрана
slides.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
});

// когда палец убрался — смотрим на разницу координат
slides.addEventListener('touchend', e => {
  const touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;     // положительное → движение влево, отрицательное → вправо
  // если палец прошёл достаточно далеко, листаем
  if (Math.abs(diff) >= SWIPE_THRESHOLD) {
    diff > 0 ? goToSlide(currentIndex + 1)   // свайп влево  → следующий слайд
             : goToSlide(currentIndex - 1); // свайп вправо → предыдущий слайд
  }
});

// при изменении размеров окна (например, поворот телефона) ширина слайда меняется
// пересчитываем текущее положение, чтобы не остаться «в пустоте»
window.addEventListener('resize', () => goToSlide(currentIndex));

// показываем самый первый слайд сразу после загрузки скрипта
goToSlide(0);