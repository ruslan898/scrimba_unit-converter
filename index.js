/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const btn = document.querySelector('#btn');

let count = 0;

init();

btn.addEventListener('click', () => {
  const inputVal = document.querySelector('#input').value;
  count = +inputVal;

  init();
});

function init() {
  const calculatedValues = calcValues(count);
  render(calculatedValues);
}

function calcValues(count) {
  const values = {
    feet: (count * 3.281).toFixed(3),
    meters: (count / 3.281).toFixed(3),
    gallons: (count * 0.264).toFixed(3),
    liters: (count / 0.264).toFixed(3),
    pounds: (count * 2.204).toFixed(3),
    kilos: (count / 2.204).toFixed(3),
  };

  return values;
}

function render(values) {
  const data = values;

  const lengthText = document.querySelector('#length-text');
  const volumeText = document.querySelector('#volume-text');
  const massText = document.querySelector('#mass-text');

  const pluralEnding = count % 10 === 1 ? '' : 's';

  lengthText.textContent = `${count} meter${pluralEnding} = ${data.feet} feet | ${count} feet = ${data.meters} meters`;
  volumeText.textContent = `${count} liter${pluralEnding} = ${data.gallons} gallons | ${count} gallon${pluralEnding} = ${data.liters} liters`;
  massText.textContent = `${count} kilo${pluralEnding} = ${data.pounds} pounds | ${count} pound${pluralEnding} = ${data.kilos} kilos`;
}
