const senha = document.getElementById("senha");
const forca = document.getElementById("forca");

senha.addEventListener("keyup", function(){

    const tamanho = senha.value.length;

    if(tamanho < 6){
        forca.innerHTML = "Senha fraca";
        forca.style.color = "red";
    }
    else if(tamanho <= 8){
        forca.innerHTML = "Senha média";
        forca.style.color = "orange";
    }
    else{
        forca.innerHTML = "Senha forte";
        forca.style.color = "green";
    }

});