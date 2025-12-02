// Ejercicio 3: Producción de una fábrica
// Una máquina produce 250 piezas por hora.
// En 8 horas de trabajo se necesita calcular:
// • El total de piezas fabricadas.
// • Cuántas cajas de 12 piezas se llenan.

// GFPI-F-135 V04

// • Cuántas piezas quedan sueltas.
import leer from "prompt-sync";

const insertar=leer();

let piezasPorHora=parseInt(insertar("ingrese la cantidad de piezas que se producen por hora :"));
let horas=parseInt(insertar("ingrese la cantidad de horas que trabajo la maquina :"));
let cantPiezasPorCaja=parseInt(insertar("ingrese cuantas piezas caben en una caja :"));

let totalPiezas=piezasPorHora*horas;

let cantCajas=Math.floor(totalPiezas / cantPiezasPorCaja);

let sobrante=totalPiezas%cantPiezasPorCaja;

console.log(`la cantidad de piezas producidas en ${horas} horas es ${totalPiezas}\nse llenaron ${cantCajas} cajas\ny sobraron ${sobrante} piezas`);
