/*
Escribir un programa que solicite una nota (número) de 0  a 10. Luego mostrar la calificación en un alert según los siguientes rangos de nota:

0-2: Muy deficiente
3-4: Insuficiente
5-6: Suficiente
7: Bien
8-9: Notable
10: Sobresaliente

Si ingreso un número que no esté dentro del rango de 0 a 10 mostrar un mensaje de “número erróneo”. Si el número ingresado no es válido mostrar el mensaje “Introduce un número válido”.
*/

let nota= Number(prompt('Escriba su nota'));

while(isNaN(nota)){
    nota = Number(prompt('El dato no es válido. Ingrese un número válido.'));
}
if(nota > 10 || nota < 0 ){
    alert('Número erróneo');
}
else if(nota === 0 || nota === 1 || nota === 2){
    alert('Tu calificación es muy deficiente');
}
else if(nota === 3 || nota === 4){
    alert('Tu calificación es insuficiente');
}
else if(nota === 5 || nota === 6){
    alert('Tu calificación es suficiente');
}
else if(nota === 7){
    alert('Tu calificacion está bien')
}
else if(nota === 8 || nota === 9){
    alert('Tu calificación es notable');
}
else{
    alert('Tu calificación es sobresaliente');
}
