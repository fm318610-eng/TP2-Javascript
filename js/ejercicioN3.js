// Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”. 
// Al salir con “cancelar” deben mostrarse todas las cadenas
//  concatenadas con un guión -.

let resultado = '';
let cadena = '';
do{
    cadena = prompt('Ingresa una cadena de texto');
    resultado = resultado + cadena + '-' ;
}
while(confirm('deseas escribir otro mensaje?'));

console.log(resultado);