// Ejercicio 4: Estadísticas de calificaciones
// Un aprendiz obtuvo las siguientes 4 notas: 4.5, 3.8, 2.9 y 4.0.
// Se debe calcular:
// • La suma de las 4 notas.
// • El promedio.
// • El resultado de la siguiente operación:
// (nota1 + nota2) * (nota3 + nota4) / 2;

import leer from "prompt-sync";

const insertar=leer();

let nota1=parseInt(insertar("ingrese la nota 1 :"));
let nota2=parseInt(insertar("ingrese la nota 2 :"));
let nota3=parseInt(insertar("ingrese la nota 3 :"));
let nota4=parseInt(insertar("ingrese la nota 4 :"));


let suma=nota1+nota2+nota3+nota4;
let promedio=Math.round(suma/3);
let operacion=(nota1+nota2)*(nota3+nota4)/2;

console.log(`el resultado de la suma fue ${suma}\nel resultado del promedio fue ${promedio}\nel resultado de la operacion fue ${operacion}`);
