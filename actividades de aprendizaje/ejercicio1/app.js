

const transporte=120000;
const alojamiento=200000;
const alimentacion=150000;

const cantPersonas=4;
const aportePorPersona=130000; 

let costoTotal=transporte+alojamiento+alimentacion;

let pago=aportePorPersona*cantPersonas;

let vueltos =pago-costoTotal;

console.log(`el costo del hotel es de ${alojamiento}$\nel del transporte es de ${transporte}$\nel de aliimentacion es ${alimentacion}$\ny da un total de ${costoTotal}$\nel pago es de ${pago}$\ny se devuelven ${vueltos}$`);

