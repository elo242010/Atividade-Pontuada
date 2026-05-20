const arquivo =
document.getElementById("arquivo");

const nomeArquivo =
document.getElementById("nomeArquivo");

arquivo.addEventListener("change", function(){

    nomeArquivo.innerHTML =
    arquivo.files[0].name;

});