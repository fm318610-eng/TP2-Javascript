//Realiza un script que pida un texto y lo muestre en mayúsculas.
const texto = prompt('Ingrese un texto');
const textoMayusculas = texto.toUpperCase();
const pantalla = document.getElementById('pantalla')
pantalla.innerHTML = `<p>Tu texto en mayúsculas es: ${textoMayusculas}</p>`