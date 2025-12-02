
import leer from "prompt-sync";

const insertar=leer();

let segundos=parseInt(insertar("ingrese el tiempo en segundos :"))


let dias=segundos/86400;

let horas=segundos/3600;

let minutos=segundos/60;

console.log(`${segundos} segundos son ${dias} dias\ncon ${horas} horas\ny ${minutos} minutos`);
