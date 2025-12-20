// let btnBackCall = document.querySelector('#btnCall')
//         btnBackCall.addEventListener('click', () => {
//             open('html/callBack.html', "_blank", "popup=yes")
//         })



document.querySelector('#btnCall').addEventListener('click', function() {
    // Размеры нового окна
    const width = 800;
    const height = 500;

    // Вычисляем координаты для центрирования
    const left = (screen.width - width) / 2;
    const top = (screen.height - height) / 2;

    // Открываем окно с рассчитанными параметрами
    window.open(
        'html/callBack.html',
        '_blank',
        `width=${width},height=${height},left=${left},top=${top}`
    );
});

document.querySelector('#btnBook').addEventListener('click', function() {
    // Размеры нового окна
    const width = 800;
    const height = 600;

    // Вычисляем координаты для центрирования
    const left = (screen.width - width) / 2;
    const top = (screen.height - height) / 2;

    // Открываем окно с рассчитанными параметрами
    window.open(
        // "../../../../../../../xampp/htdocs/myScripts/html/book.php",
        'http://localhost/myScripts/book/book.php',
        '_blank',
        `width=${width},height=${height},left=${left},top=${top}`
    );
});

