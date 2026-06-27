/*Realiza un script que escriba una pirámide del 1 al 30 de la siguiente forma :

1
22
333
4444
55555
666666
*/
for(let i=1; i <= 30; i++){
    let piramide = i.toString()
    let repeat = piramide.repeat(i)
    console.log(repeat);
}