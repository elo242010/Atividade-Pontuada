const saldo = 1000;

document.getElementById("transferir")
.addEventListener("click", function(){

    const valor = Number(
        document.getElementById("valor").value
    );

    const mensagem =
        document.getElementById("mensagem");

    if(valor <= 0){
        mensagem.innerHTML = "Digite um valor válido!";
        mensagem.style.color = "red";
    }
    else if(valor > saldo){
        mensagem.innerHTML = "Saldo insuficiente!";
        mensagem.style.color = "red";
    }
    else{

        const confirmar =
            confirm("Confirmar transferência?");

        if(confirmar){
            mensagem.innerHTML =
                "Transferência realizada!";
            mensagem.style.color = "green";
        }

    }

});