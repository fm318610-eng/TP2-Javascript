/*
Realizar una página con un script que calcule el valor de la letra de un número de DNI (Documento nacional de identidad).
El algoritmo para calcular la letra del dni es el siguiente :

El número debe ser entre 0 y 99999999
Debemos calcular el resto de la división entera entre el número y el número 23.
Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes:  (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E) 
Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
Deberá de repetirse el proceso hasta que el usuario pulse «cancelar».
*/
const letras = 'TRWAGMYFPDXBNJZSQVHLCKE'
while(true){
    let documento = prompt('Ingrese su documento');
    let numDocumento = parseInt(documento);
    if(documento === null){
        break;
    }else if(isNaN(numDocumento)){
        alert('El dato ingresado no es un numero. Intentalo otra vez');
    }
    else if(numDocumento < 0 || numDocumento > 99999999 ){
        alert('El número ingresado no está dentro del rango. Intentalo otra vez');
    }
    else{
        let resto = (numDocumento % 23);
        let lugar = letras.charAt(resto);
        alert('Tu numero de DNI es: ' + numDocumento + ' la letra correspindiente al lugar es: ' + lugar);
    }
    
}

