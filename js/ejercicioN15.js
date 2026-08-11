//Realiza un script que cuente el número de vocales que tiene un texto.
const texto = prompt('Ingresa un texto');
const minusculas = texto.toLocaleLowerCase()
const pantalla = document.getElementById('pantalla')
let Vocal = []
for(let i = 0; i < minusculas.length; i++){
let vocales = minusculas.charAt(i)
if(vocales === 'a' || vocales === 'e' || vocales === 'i' || vocales === 'o' || vocales === 'u'){
    Vocal.push(vocales);
}
}
let numVocales = Vocal.length;
pantalla.innerHTML = `El número de vocales usadas en el texto ingresado es: ${numVocales}`

