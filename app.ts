// Valida que la fecha tenga formato YYYY-MM-DD y que exista en el calendario.
function validarFecha(fecha: string): Date {
    const formatoValido: RegExp = /^\d{4}-\d{2}-\d{2}$/;

    if (!formatoValido.test(fecha)) {
        throw new Error("Formato incorrecto. Utiliza YYYY-MM-DD.");
    }

    const [anioNacimiento, mesNacimiento, diaNacimiento] = fecha.split("-").map(Number);
    const fechaNacimiento: Date = new Date(
        anioNacimiento,
        mesNacimiento - 1,
        diaNacimiento
    );

    const fechaExiste: boolean =
        fechaNacimiento.getFullYear() === anioNacimiento &&
        fechaNacimiento.getMonth() === mesNacimiento - 1 &&
        fechaNacimiento.getDate() === diaNacimiento;

    if (!fechaExiste) {
        throw new Error("La fecha de nacimiento no es válida.");
    }

    const fechaActual: Date = new Date();

    if (fechaNacimiento > fechaActual) {
        throw new Error("La fecha de nacimiento no puede estar en el futuro.");
    }

    return fechaNacimiento;
}

// Calcula la edad en años completos a partir de una fecha de nacimiento.
function calcularEdad(fecha: string): number {
    const fechaNacimiento: Date = validarFecha(fecha);
    const fechaActual: Date = new Date();

    let edad: number =
        fechaActual.getFullYear() - fechaNacimiento.getFullYear();

    const yaCumplioEsteAnio: boolean =
        fechaActual.getMonth() > fechaNacimiento.getMonth() ||
        (fechaActual.getMonth() === fechaNacimiento.getMonth() &&
            fechaActual.getDate() >= fechaNacimiento.getDate());

    if (!yaCumplioEsteAnio) {
        edad--;
    }

    return edad;
}

// Lee la fecha desde los argumentos de la terminal y muestra el resultado.
declare const process: {
    argv: string[];
    exitCode?: number;
};

const fechaIngresada: string | undefined = process.argv[2];

if (fechaIngresada === undefined) {
    console.log("Uso: node app.js YYYY-MM-DD");
    console.log("Ejemplo: node app.js 2000-05-20");
} else {
    try {
        const edadCalculada: number = calcularEdad(fechaIngresada);
        console.log(`La edad es: ${edadCalculada} años.`);
    } catch (error: unknown) {
        const mensaje: string =
            error instanceof Error
                ? error.message
                : "Ocurrió un error inesperado.";

        console.error(`Error: ${mensaje}`);
        process.exitCode = 1;
    }
}
