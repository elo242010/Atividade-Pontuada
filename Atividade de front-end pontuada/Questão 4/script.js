const quantidade = document.getElementById("quantidade");
const total = document.getElementById("total");

const valor = 3000;

quantidade.addEventListener("input", function(){

    total.innerHTML = valor * quantidade.value;

});