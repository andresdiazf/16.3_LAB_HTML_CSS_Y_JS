const numero = document.getElementById("numero");
const botonSumar = document.getElementById("boton");
const botonRestar = document.getElementById("boton2");

let valorActual = 0;

botonSumar.addEventListener("click",function(){  
    valorActual++;
    numero.innerText = valorActual;
    if (valorActual >= 10) {
        numero.style.color ="red";
    }
});

botonRestar.addEventListener("click",function(){
    valorActual--;
    numero.innerText = valorActual;
    if (valorActual < 10) {
        numero.style.color ="orange";
    }
});
