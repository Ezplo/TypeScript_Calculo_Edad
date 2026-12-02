"use strict";
// Valida que la fecha tenga formato YYYY-MM-DD y que exista en el calendario.
function validarFecha(fecha) {
    const formatoValido = /^\d{4}-\d{2}-\d{2}$/;
    if (!formatoValido.test(fecha)) {
        throw new Error("Formato incorrecto. Utiliza YYYY-MM-DD.");
    }
    const [anioNacimiento, mesNacimiento, diaNacimiento] = fecha.split("-").map(Number);
    const fechaNacimiento = new Date(anioNacimiento, mesNacimiento - 1, diaNacimiento);
    const fechaExiste = fechaNacimiento.getFullYear() === anioNacimiento &&
        fechaNacimiento.getMonth() === mesNacimiento - 1 &&
        fechaNacimiento.getDate() === diaNacimiento;
    if (!fechaExiste) {
        throw new Error("La fecha de nacimiento no es válida.");
    }
    const fechaActual = new Date();
    if (fechaNacimiento > fechaActual) {
        throw new Error("La fecha de nacimiento no puede estar en el futuro.");
    }
    return fechaNacimiento;
}
// Calcula la edad en años completos a partir de una fecha de nacimiento.
function calcularEdad(fecha) {
    const fechaNacimiento = validarFecha(fecha);
    const fechaActual = new Date();
    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    const yaCumplioEsteAnio = fechaActual.getMonth() > fechaNacimiento.getMonth() ||
        (fechaActual.getMonth() === fechaNacimiento.getMonth() &&
            fechaActual.getDate() >= fechaNacimiento.getDate());
    if (!yaCumplioEsteAnio) {
        edad--;
    }
    return edad;
}
const fechaIngresada = process.argv[2];
if (fechaIngresada === undefined) {
    console.log("Uso: node app.js YYYY-MM-DD");
    console.log("Ejemplo: node app.js 2000-05-20");
}
else {
    try {
        const edadCalculada = calcularEdad(fechaIngresada);
        console.log(`La edad es: ${edadCalculada} años.`);
    }
    catch (error) {
        const mensaje = error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado.";
        console.error(`Error: ${mensaje}`);
        process.exitCode = 1;
    }
}
