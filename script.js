// Un evento es una acción que ocurre en el navegador (ej: click, submit, input, blur)
// que podemos detectar usando "listeners" para ejecutar código en respuesta a ellos.
// En este código usamos los eventos 'submit' (al enviar el formulario) y 'input' (al escribir en los campos)

const form = document.getElementById('registro-form');
const nombreInput = document.getElementById('nombre');
const correoInput = document.getElementById('correo');
const contraseñaInput = document.getElementById('contraseña');
const edadInput = document.getElementById('edad');

const nombreError = document.getElementById('nombre-error');
const correoError = document.getElementById('correo-error');
const contraseñaError = document.getElementById('contraseña-error');
const edadError = document.getElementById('edad-error');

function validarNombre() {
    const nombre = nombreInput.value.trim();
    if (nombre.length < 3) {
        nombreError.textContent = 'El nombre debe tener al menos 3 caracteres';
        return false;
    }
    nombreError.textContent = '';
    return true;
}

function validarCorreo() {
    const correo = correoInput.value.trim();
    if (!correo.includes('@')) {
        correoError.textContent = 'El correo debe contener @';
        return false;
    }
    const [usuario, dominio] = correo.split('@');
    if (!dominio.includes('.')) {
        correoError.textContent = 'El dominio debe contener un punto (ej: example.com)';
        return false;
    }
    correoError.textContent = '';
    return true;
}

function validarContraseña() {
    const contraseña = contraseñaInput.value;
    if (contraseña.length < 8) {
        contraseñaError.textContent = 'Mínimo 8 caracteres';
        return false;
    }
    if (!/\d/.test(contraseña)) {
        contraseñaError.textContent = 'Debe contener al menos un número';
        return false;
    }
    contraseñaError.textContent = '';
    return true;
}

function validarEdad() {
    const edad = parseInt(edadInput.value);
    if (isNaN(edad) || edad < 18 || edad > 100) {
        edadError.textContent = 'Edad debe ser un número entre 18 y 100';
        return false;
    }
    edadError.textContent = '';
    return true;
}

// Evento 'input': se dispara cada vez que el usuario escribe en un campo
nombreInput.addEventListener('input', validarNombre);
correoInput.addEventListener('input', validarCorreo);
contraseñaInput.addEventListener('input', validarContraseña);
edadInput.addEventListener('input', validarEdad);

// Evento 'submit': se dispara al enviar el formulario
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que el formulario se envíe y recargue la página

    const esValido = validarNombre() && validarCorreo() && validarContraseña() && validarEdad();
    if (esValido) {
        alert('Formulario enviado correctamente!');
        form.reset();
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
    }
});