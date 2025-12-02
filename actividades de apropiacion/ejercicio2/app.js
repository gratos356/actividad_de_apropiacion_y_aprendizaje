import leer from "prompt-sync";

const insertar=leer();

console.log("Bien venido");

let nota1=parseInt(insertar("ingrese la nota 1 :"));
let nota2=parseInt(insertar("ingrese la nota 2 :"));
let nota3=parseInt(insertar("ingrese la nota 3 :"));

let promedio =(nota1+nota2+nota3)/3

console.log(`el promedio de las 3 notas es ${promedio}`);
