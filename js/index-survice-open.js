const btnSmartTourism = document.getElementById('smart-tourism');
const contentSmartTourism = document.getElementById('smart-tourism-content');

btnSmartTourism.addEventListener('click', function(event) {
  event.preventDefault(); // Блокируем отправку формы
  contentSmartTourism.style.display = 'flex';

  contentCafe.style.display = 'none';
  contentGim.style.display = 'none';
  contentChildren.style.display = 'none';
  contentPet.style.display = 'none';
  contentCar.style.display = 'none';
});


const btnCafe = document.getElementById('cafe');
const contentCafe = document.getElementById('cafe-content');

btnCafe.addEventListener('click', function(event) {
  event.preventDefault(); 
  contentCafe.style.display = 'flex';

  contentSmartTourism.style.display = 'none';
  contentGim.style.display = 'none';
  contentChildren.style.display = 'none';
  contentPet.style.display = 'none';
  contentCar.style.display = 'none';
});


const btnGim = document.getElementById('gim');
const contentGim = document.getElementById('gim-content');

btnGim.addEventListener('click', function(event) {
  event.preventDefault(); 
  contentGim.style.display = 'flex';

  contentCafe.style.display = 'none';
  contentSmartTourism.style.display = 'none';
  contentChildren.style.display = 'none';
  contentPet.style.display = 'none';
  contentCar.style.display = 'none';
});


const btnChildren = document.getElementById('children');
const contentChildren = document.getElementById('children-content');

btnChildren.addEventListener('click', function(event) {
  event.preventDefault(); 
  contentChildren.style.display = 'flex';

  contentCafe.style.display = 'none';
  contentSmartTourism.style.display = 'none';
  contentGim.style.display = 'none';
  contentPet.style.display = 'none';
  contentCar.style.display = 'none';
});


const btnPet = document.getElementById('pet');
const contentPet = document.getElementById('pet-content');

btnPet.addEventListener('click', function(event) {
  event.preventDefault(); 
  contentPet.style.display = 'flex';

  contentChildren.style.display = 'none';
  contentCafe.style.display = 'none';
  contentSmartTourism.style.display = 'none';
  contentGim.style.display = 'none';
  contentCar.style.display = 'none';
});


const btnCar = document.getElementById('car');
const contentCar = document.getElementById('car-content');

btnCar.addEventListener('click', function(event) {
  event.preventDefault(); 
  contentCar.style.display = 'flex';

  contentPet.style.display = 'none';
  contentChildren.style.display = 'none';
  contentCafe.style.display = 'none';
  contentSmartTourism.style.display = 'none';
  contentGim.style.display = 'none';
});
