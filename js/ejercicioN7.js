//Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el usuario
//  (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).

let inversa = prompt('Ingrese un número menor a 50');

while(isNaN(inversa) || inversa > 50){
    inversa = Number(prompt('El dato ingresado no es válido. Intentalo otra vez'));
}
for(let i = inversa; i > 0; i--){
    let f = i.toString()
    let r = f.repeat(i)
    console.log(r)
}
