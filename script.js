const dot = document.querySelector('.dot');
const wrapper = document.querySelector('.wrapper');
const inputs = document.querySelectorAll('input');
const h1_x = document.querySelector('#h1-x > span');
const h1_y = document.querySelector('#h1-y > span');

inputs.forEach(input => input.addEventListener('input', positionUpdate));

function positionUpdate() {
  let x = +inputs[0].value;
  let y = +inputs[1].value;

  // Arka plan pozisyonu
  wrapper.style.backgroundPosition = `${x}% ${y}%`;

  // X ve Y değerlerini ekranda göster
  h1_x.textContent = x;
  h1_y.textContent = y;

  // Dot pozisyonu
  let wrp_width = parseInt(window.getComputedStyle(wrapper).getPropertyValue("width"), 10);
  let wrp_height = parseInt(window.getComputedStyle(wrapper).getPropertyValue("height"), 10);
  let dot_width = parseInt(window.getComputedStyle(dot).getPropertyValue("width"), 10);

  dot.style.left = (wrp_width / 100 * x - dot_width / 2) + 'px';
  dot.style.top = (wrp_height / 100 * y - dot_width / 2) + 'px';
}
