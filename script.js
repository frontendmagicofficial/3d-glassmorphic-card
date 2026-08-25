const cardStage = document.getElementById('cardStage');
const glassCard = document.getElementById('glassCard');
const formStage = document.getElementById('formStage');

const inputNumber = document.getElementById('inputNumber');
const inputName = document.getElementById('inputName');
const inputExpiry = document.getElementById('inputExpiry');
const inputCvv = document.getElementById('inputCvv');

const displayNumber = document.getElementById('displayNumber');
const displayName = document.getElementById('displayName');
const displayExpiry = document.getElementById('displayExpiry');
const displayCvv = document.getElementById('displayCvv');

document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 25;
  const y = (window.innerHeight / 2 - e.clientY) / 25;

  if (!glassCard.classList.contains('flipped')) {
    glassCard.style.transform = `rotateY(${-x}deg) rotateX(${y}deg)`;
  } else {
    glassCard.style.transform = `rotateY(${180 - x}deg) rotateX(${y}deg)`;
  }

  formStage.style.transform = `rotateY(${-x * 0.3}deg) rotateX(${y * 0.3}deg)`;
});

document.addEventListener('mouseleave', () => {
  if (!glassCard.classList.contains('flipped')) {
    glassCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
  } else {
    glassCard.style.transform = `rotateY(180deg) rotateX(0deg)`;
  }
  formStage.style.transform = `rotateY(0deg) rotateX(0deg)`;
});

cardStage.addEventListener('click', () => {
  glassCard.classList.toggle('flipped');
});

inputNumber.addEventListener('input', (e) => {
  let val = e.target.value.replace(/\D/g, '');
  val = val.replace(/(.{4})/g, '$1 ').trim();
  e.target.value = val;
  displayNumber.innerText = val || '•••• •••• •••• ••••';
});

inputName.addEventListener('input', (e) => {
  displayName.innerText = e.target.value.toUpperCase() || 'ALEXANDER PIERCE';
});

inputExpiry.addEventListener('input', (e) => {
  let val = e.target.value.replace(/\D/g, '');
  if (val.length >= 2) {
    val = val.substring(0, 2) + '/' + val.substring(2, 4);
  }
  e.target.value = val;
  displayExpiry.innerText = val || '12/28';
});

inputCvv.addEventListener('input', (e) => {
  let val = e.target.value.replace(/\D/g, '');
  e.target.value = val;
  displayCvv.innerText = val || '883';
});

inputCvv.addEventListener('focus', () => {
  glassCard.classList.add('flipped');
});

[inputNumber, inputName, inputExpiry].forEach(input => {
  input.addEventListener('focus', () => {
    glassCard.classList.remove('flipped');
  });
});