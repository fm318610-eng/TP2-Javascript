// Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50) 

let numero = prompt('Ingrese un número menor a 50');

while(isNaN(numero) || numero > 50){
    numero = prompt('Inténtalo de nuevo');
}

for(let i = 1; i <= numero; i++){
    let variable = '';
    for(let j = 1; j <= i; j++){
        variable = variable + j
    }
    console.log(variable);
}