// Inputs
const usuario = document.getElementById('usuario');
const correo = document.getElementById('correoElectronico');
const password1 = document.getElementById('password1');
const password2 = document.getElementById('password2');

// Divs de error
const errorUsuario = document.getElementById('error-usuario');
const errorCorreo = document.getElementById('error-correoElectronico');
const errorPassword1 = document.getElementById('error-password1');
const errorPassword2 = document.getElementById('error-password2');
const alertaGeneral = document.getElementById('alerta-general');

// 🔹 Funciones de validación individuales
function validarUsuario() {
    errorUsuario.textContent = "";
    if (!usuario.value.trim()) {
        errorUsuario.textContent = "El nombre de usuario es obligatorio";
        return false;
    } else if (usuario.value.trim().length < 3) {
        errorUsuario.textContent = "Debe tener al menos 3 caracteres";
        return false;
    }
    return true;
}

function validarCorreo() {
    errorCorreo.textContent = "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correo.value.trim()) {
        errorCorreo.textContent = "El correo es obligatorio";
        return false;
    } else if (!emailRegex.test(correo.value.trim())) {
        errorCorreo.textContent = "Formato de correo inválido";
        return false;
    }
    return true;
}

function validarPassword() {
    errorPassword1.textContent = "";
    const pw = password1.value;
    const errores = [];
    if (pw.length < 8) errores.push("Mínimo 8 caracteres");
    if (!/[A-Z]/.test(pw)) errores.push("Una mayúscula");
    if (!/[a-z]/.test(pw)) errores.push("Una minúscula");
    if (!/\d/.test(pw)) errores.push("Un número");
    if (!/[!@#$%^&*(),.?\":{}|<>_]/.test(pw)) errores.push("Un símbolo");

    if (!pw) {
        errorPassword1.textContent = "La contraseña es obligatoria";
        return false;
    } else if (errores.length > 0) {
        errorPassword1.textContent = "Requiere: " + errores.join(", ");
        return false;
    }
    return true;
}

function validarPassword2() {
    errorPassword2.textContent = "";
    if (password2.value !== password1.value) {
        errorPassword2.textContent = "Las contraseñas no coinciden";
        return false;
    }
    return true;
}

// 🔹 Validación completa al hacer clic en Register
function registroUsuario() {
    const u = validarUsuario();
    const c = validarCorreo();
    const p1 = validarPassword();
    const p2 = validarPassword2();

    if (u && c && p1 && p2) {
        alertaGeneral.textContent = "Formulario válido ✅";
        alertaGeneral.classList.add("text-green-500");
        alertaGeneral.classList.remove("text-red-500");
    } else {
        alertaGeneral.textContent = "Corrige los errores antes de continuar ❌";
        alertaGeneral.classList.add("text-red-500");
        alertaGeneral.classList.remove("text-green-500");
    }
}

// 🔹 Listeners en tiempo real
usuario.addEventListener("input", validarUsuario);
correo.addEventListener("input", validarCorreo);
password1.addEventListener("input", validarPassword);
password2.addEventListener("input", validarPassword2);


//Seccin teclas:
// Selecciona todos los inputs dentro del formulario de login
const inputs = document.querySelectorAll("input");

// Recorre todos los inputs y agrega un listener para la tecla Enter
inputs.forEach((input, index) => {
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault(); // evita que intente enviar el formulario

            // Valida el campo actual antes de moverse
            if (input.id === "usuario") validarUsuario();
            if (input.id === "correoElectronico") validarCorreo();
            if (input.id === "password1") validarPassword();
            if (input.id === "password2") validarPassword2();

            // Si hay otro input después → mover el foco
            if (index < inputs.length - 1) {
                inputs[index + 1].focus();
            } else {
                // Si es el último input, ejecuta el login
                loginUsuario();
            }
        }
    });
});