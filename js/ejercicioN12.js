//Realiza un script que genere un número aleatorio entre 1 y 99
const numero = Math.floor(Math.random()* (100 - 1)) +1;
console.log(numero)

const pantalla = document.getElementById('pantalla')
pantalla.innerHTML = `<p>El número aleatorio es: ${numero}</p>`