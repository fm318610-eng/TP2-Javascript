const nombre1 = prompt('Ingresa el primer nombre')
const edad1 = parseInt(prompt('Ingresa su edad'));
const nombre2 = prompt('Ingresa el segundo nombre');
const edad2 = parseInt(prompt('Ingresa su edad'));
const nombre3 = prompt('Ingresa el tercer nombre ');
const edad3 = parseInt(prompt('Ingresa su edad'))

let calculo = Math.max(edad1, edad2, edad3);

if(calculo === edad1){
    console.log('el mayor es ' + nombre1)
}
else if(calculo === edad2){
    console.log('el mayor es ' + nombre2)
}
else{
    console.log('el mayor es ' + nombre3)
}

