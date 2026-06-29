//10-Realizar un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una debe
//debe escribise un número consecutivo en orden descendente. Si, por ej
//la tabla es de 7x5 los números deben ir del 35 al 1.

const pantalla = document.getElementById('pantalla')
const filas = parseInt(prompt('Ingresa el número de filas deseado'));
const columnas = parseInt(prompt('Ingrese el número de columnas deseado'));
let celdas = filas * columnas

//pantalla.textContent = '<p>Hola mundo </p>'

let tabla = '<table class="table table-striped"><tbody>'

for(let indiceFilas=1; indiceFilas <= filas; indiceFilas++){
    tabla += `<tr>`
   for(let indiceColumnas=1; indiceColumnas <= columnas; indiceColumnas++){
    tabla += `<td>${celdas--}</td>`
   } 
   tabla += `</tr>`
}
tabla += `</tbody></table>`


pantalla.innerHTML = tabla;

