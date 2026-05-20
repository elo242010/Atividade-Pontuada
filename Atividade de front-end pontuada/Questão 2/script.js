const temp = document.getElementById("temp");

temp.addEventListener("keyup", function(){

    const valor = Number(temp.value);

    if(valor < 40){
        document.body.style.backgroundColor = "green";
    }
    else if(valor <= 70){
        document.body.style.backgroundColor = "yellow";
    }
    else{
        document.body.style.backgroundColor = "red";
    }

});