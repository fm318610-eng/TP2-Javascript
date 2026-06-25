//Escribir un programa que solicite la edad y si es mayor de 18 años
//  mostrar un mensaje que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.

const edad = Number(prompt('Ingresa tu edad'));
if(isNaN(edad)){
    console.log('Debe ingresar la edad en números')
}
else if(edad >= 18){
    console.log('ya puedes conducir');
}
else{
    console.log('Eres menor de edad, no puedes conducir');
}