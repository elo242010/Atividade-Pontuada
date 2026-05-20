const horarios =
document.querySelectorAll(".horario");

horarios.forEach(function(horario){

    horario.addEventListener("click", function(){

        horarios.forEach(h => {
            h.style.background = "";
        });

        horario.style.background =
        "lightgreen";

    });

});