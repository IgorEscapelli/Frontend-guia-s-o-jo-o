moment.locale('pt-br')

const clock = document.getElementById("clock");
const week = document.getElementById("week");
const date = document.getElementById("date");

const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu-mobile');

setInterval(updateClock, 1000);
updateClock();

function updateClock() {
  clock.innerText = moment().format('LTS');
  date.innerText = moment().format('L');
  week.innerText = moment().format('dddd');
}


toggle.addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    menu.classList.toggle('active');
  }
});

menu.addEventListener('click', () => {
  document.getElementById('menu-mobile').classList.remove('active');
});
