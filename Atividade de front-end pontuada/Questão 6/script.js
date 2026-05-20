const luz = document.getElementById("luz");
const lampada = document.getElementById("lampada");

luz.addEventListener("input", function(){

    let intensidade = luz.value;

    lampada.style.backgroundColor =
        `rgb(${intensidade}, ${intensidade}, 0)`;

});