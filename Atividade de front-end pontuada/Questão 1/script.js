const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if(usuario === "" || senha === ""){
        mensagem.innerHTML = "Preencha todos os campos!";
        mensagem.style.color = "red";
    }else{
        mensagem.innerHTML = "Login realizado com sucesso!";
        mensagem.style.color = "green";
    }

});