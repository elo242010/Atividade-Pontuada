let votos = {};

document.getElementById("votar")
.addEventListener("click", function(){

    let candidato =
    document.getElementById("candidato").value;

    votos[candidato] =
    (votos[candidato] || 0) + 1;

    document.getElementById("resultado")
    .innerHTML = JSON.stringify(votos);

});