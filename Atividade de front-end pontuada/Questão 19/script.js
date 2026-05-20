const reais =
document.getElementById("reais");

const dolar =
document.getElementById("dolar");

const cotacao = 5;

reais.addEventListener("input", function(){

    let valor = reais.value / cotacao;

    dolar.innerHTML =
    "US$ " + valor.toFixed(2);

});