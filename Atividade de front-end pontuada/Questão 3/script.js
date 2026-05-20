const comentario = document.getElementById("comentario");
const contador = document.getElementById("contador");

comentario.addEventListener("input", function(){

    contador.innerHTML = 200 - comentario.value.length;

});