
const validarRut = (rut) => {
    const expresion = /^[0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[0-9kK]{1}$/;
    return expresion.test(rut);
};

const validarFecha = (fecha) => {
   
    const expresion = /^\d{8}$/;
    return expresion.test(fecha);
};