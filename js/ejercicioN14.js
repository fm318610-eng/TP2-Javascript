// Realiza un script que pida una cadena de texto y lo muestre poniendo el signo – entre cada
//  carácter sin usar el método replace. Por ejemplo, si tecleo “hola qué tal”, deberá salir
//  “h-o-l-a- -q-u-e- -t-a-l”.

const texto = prompt('Ingrese una cadena de texto');
const pantalla = document.getElementById('pantalla')

for(let i = 0; i < texto.length; i++){
   let letra = texto.charAt(i)

   if(i === texto.length -1){
    pantalla.textContent += letra;
   }
   else{
   pantalla.textContent += `${letra}-`
   }
}
