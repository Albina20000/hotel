const btnCheck = document.getElementById('form-btn-check');
const contentNumbers = document.getElementById('content-numbers');

btnCheck.addEventListener('click', function(event) {
  event.preventDefault(); // Блокируем отправку формы
  contentNumbers.style.display = 'block';
});


const btnNumbers = document.querySelectorAll('.numbers-li-link');
const contentInfo = document.getElementById('form-info-content');

btnNumbers.forEach(btn => {
  btn.addEventListener('click', function(event) {
    event.preventDefault();
    
    if (contentNumbers) {
      contentNumbers.style.display = 'none';
    }
    
    contentInfo.style.display = 'flex';
  });
});

const contentFormDate = document.getElementById('content-form-date');

btnCheck.addEventListener('click', function(event) {
  event.preventDefault(); // Блокируем отправку формы
  contentFormDate.style.display = 'none';
});


const btnChange = document.getElementById('form-btn-change');
btnChange.addEventListener('click', function(event) {
  event.preventDefault(); // Блокируем отправку формы
  contentFormDate.style.display = 'flex';
  contentInfo.style.display = 'none';
});



// Получаем все кнопки выбора номеров
const selectButtons = document.querySelectorAll('.numbers-li-link[id]');
const hiddenInput = document.getElementById('selected-room-id');

// Обработчик клика по кнопке выбора номера
selectButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Если кликнули не по кнопке «Выбрать другой», а по выбору номера
        if (this.textContent.trim() === 'Выбрать') {
            const roomId = this.id; // Получаем ID кнопки
            
            // Сохраняем ID в скрытое поле
            hiddenInput.value = roomId; 
        }
    });
});

// Обработчик кнопки «Выбрать другой номер»
document.getElementById('form-btn-change').addEventListener('click', function() {
    formContainer.style.display = 'none';
    // Снимаем выделение
    document.querySelectorAll('.numbers-li.selected').forEach(el => {
        el.classList.remove('selected');
    });
    // Очищаем ID
    hiddenInput.value = '';
});




// Функция для скрытия выбранных номеров номеров
// async function hideBookedRooms() {
//     try 
//     {
//       // Запрос к PHP‑скрипту
//       const response = await fetch('http://localhost/myScripts/none.php');
//       const data = await response.json();
      
//       // Скрываем элементы с ID из списка
//       data.hiddenIds.forEach(id => 
//       {
//         const element = document.getElementById(id);
//         if (element) 
//         {
//           element.style.display = 'none';
//         }

//       });
//     } 
//     catch (error) 
//     {
//       console.error('Ошибка при получении данных:', error);
//     }
// }

// // Запускаем после загрузки страницы
// document.addEventListener('DOMContentLoaded', hideBookedRooms);





// async function refreshRoomVisibility() {
//     try {
//         const response = await fetch('http://localhost/myScripts/none.php');
//         const data = await response.json();
        
//         // Проходим по всем номерам
//         Object.keys(data.statuses).forEach(id => {
//             const element = document.getElementById(id);
//             if (element) {
//                 // Если status = true → показываем, иначе скрываем
//                 element.style.display = data.statuses[id] ? 'block' : 'none';
//             }
//         });
//     } catch (error) {
//         console.error('Ошибка при обновлении статусов:', error);
//     }
// }

// // Запускаем при загрузке страницы
// document.addEventListener('DOMContentLoaded', refreshRoomVisibility);

// Обновляем каждые 30 секунд (можно менять интервал)
// setInterval(refreshRoomVisibility, 30000);




async function refreshRoomVisibility() {
    try {
        // Отправляем асинхронный запрос к PHP‑скрипту на сервере
        // Ожидается получение JSON с актуальными статусами номеров
        const response = await fetch('http://localhost/myScripts/none.php');
        
        // Преобразуем полученный ответ в JSON‑объект
        const data = await response.json();
        
        // Проходим по всем ключам объекта data.statuses (это ID номеров)
        Object.keys(data.statuses).forEach(id => {
            // Находим HTML‑элемент с соответствующим ID на странице
            const element = document.getElementById(id);
            
            // Если элемент найден (существует в DOM)
            if (element) {
                // Меняем стиль отображения элемента:
                // - если status = true → показываем (display: block)
                // - если status = false → скрываем (display: none)
                element.style.display = data.statuses[id] ? 'block' : 'none';
            }
        });
    } catch (error) {
        // В случае ошибки (недоступность сервера, неверный JSON и т. п.)
        // выводим сообщение в консоль браузера для отладки
        console.error('Ошибка при обновлении статусов:', error);
    }
}

// Запускаем функцию refreshRoomVisibility при полной загрузке HTML‑страницы
// Это гарантирует, что все элементы уже созданы и доступны для манипуляции
document.addEventListener('DOMContentLoaded', refreshRoomVisibility);

