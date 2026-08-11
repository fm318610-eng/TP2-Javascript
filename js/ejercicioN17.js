//Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.
const pantalla = document.getElementById('pantalla')
const texto = prompt('Ingrese el texto deseado');
let vocalEncontrada = '';
let lugarEncontrado = -1;
for(let i = 0; i < texto.length; i++){
    let vocal = texto.charAt(i).toLowerCase();

    if(vocal === 'a' || vocal === 'e' || vocal === 'i' || vocal === 'o' || vocal === 'u'){
        vocalEncontrada = texto.charAt(i);
        lugarEncontrado = i;
        break;
    }
}
if(lugarEncontrado === -1){
    pantalla.innerHTML = `<p>El texto ingresado no tiene vocales</p>`
}
else{
pantalla.innerHTML = `<p>La vocal ${vocalEncontrada} está en la posición ${lugarEncontrado}</p>`
}