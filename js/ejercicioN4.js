//Realiza un script que pida números hasta que se pulse “cancelar”.
//  Si no es un número deberá indicarse con un «alert» y seguir 
// pidiendo números. Al salir con “cancelar” deberá indicarse la
//  suma total de los números introducidos.


let sumatoria = 0;
let entrada;

do{
    entrada = prompt('Escriba el número que desea sumar o cancele para salir');
    if(entrada === null){
        console.log('el programa finalizó');
        break;
    }
    else{
        let numero = Number(entrada);
        if(isNaN(numero)){
    alert('el dato ingresado no es un numero');}
    else{
    sumatoria = sumatoria + numero;}
    }
    
}
while(entrada !== null);

    console.log('La suma de los números es: ' + sumatoria)
