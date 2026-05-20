const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const resultado = document.getElementById("resultado");

function calcularIMC(){

    let p = Number(peso.value);
    let a = Number(altura.value);

    if(p > 0 && a > 0){

        let imc = p / (a * a);

        resultado.innerHTML =
        "IMC: " + imc.toFixed(2);

    }

}

peso.addEventListener("input", calcularIMC);
altura.addEventListener("input", calcularIMC);