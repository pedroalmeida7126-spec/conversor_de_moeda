let form = document.getElementById("converteform");
let amount = document.getElementById("amount");
let converte = document.getElementById("converte");
let moeda = document.getElementById("moeda");
let moedaConvertida = document.getElementById("moedaConvertida");
let carregando = document.querySelector(".carregando");
let result = document.querySelector(".result");
let erro = document.querySelector(".erro");

const API_URL = "https://api.exchangerate-api.com/v4/latest/";

async function buscarmoeda() {
  try {
    carregando.style.display = "block";
    erro.style.display = "none";
    result.textContent = "";

    const response = await fetch(API_URL + moeda.value);
    const data = await response.json();

    const rate = data.rates[moedaConvertida.value];
    const convertedRate = parseFloat(amount.value) * rate;

    converte.value = convertedRate.toFixed(2);
    result.textContent = `💱 ${convertedRate.toFixed(2)} ${moedaConvertida.value}`;
    carregando.style.display = "none";
  } catch (e) {
    carregando.style.display = "none";
    erro.style.display = "block";
    erro.textContent = "😔 Falha ao buscar a moeda.";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  buscarmoeda();
});