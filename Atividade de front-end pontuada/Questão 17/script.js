const iniciar =
document.getElementById("iniciar");

const semaforo =
document.getElementById("semaforo");

iniciar.addEventListener("click", function(){

    semaforo.style.background = "green";

    setTimeout(() => {
        semaforo.style.background = "yellow";
    }, 2000);

    setTimeout(() => {
        semaforo.style.background = "red";
    }, 4000);

});