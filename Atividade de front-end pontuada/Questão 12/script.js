const estrelas =
document.querySelectorAll(".estrela");

const nota =
document.getElementById("nota");

estrelas.forEach(function(estrela, index){

    estrela.addEventListener("click", function(){

        nota.innerHTML =
        "Você avaliou com " +
        (index + 1) + " estrelas";

    });

});