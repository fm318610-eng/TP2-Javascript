//Realiza un script que pida una cadena de texto y la devuelva al revés. 
// Es decir, si tecleo “hola que tal” deberá mostrar “lat euq aloh”.
const pantalla = document.getElementById('pantalla')
const texto = prompt('Ingrese un texto')
let textoReves = '';

for(let i = texto.length -1; i >= 0; i--){
    let letra = texto.charAt(i);
    textoReves += letra;
}

pantalla.innerHTML = `<p>${textoReves}</p>`