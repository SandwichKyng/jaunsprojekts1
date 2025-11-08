
const PI = 3.14;
const calcButton = document.getElementById("calc-Button");
const inputfield = document.getElementById("input-field");
const resultContainer = document.getElementById("result-container");


calcButton.addEventListener("click", listenerFunction);

function listenerFunction () {
    let radius = inputfield.value;
    let area = PI * radius * radius;
    let circumference = 2 * PI * radius;
  resultContainer.innerHTML = `Laukums: ${area}; R.l. garums; ${circumference}`;
}

