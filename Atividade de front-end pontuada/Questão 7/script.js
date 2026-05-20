const busca = document.getElementById("busca");
const filmes = document.querySelectorAll("#lista li");

busca.addEventListener("keyup", function(){

    const texto = busca.value.toLowerCase();

    filmes.forEach(function(filme){

        if(filme.innerHTML.toLowerCase().includes(texto)){
            filme.style.display = "block";
        }
        else{
            filme.style.display = "none";
        }

    });

});