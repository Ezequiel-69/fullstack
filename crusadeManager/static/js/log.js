// --- Selección de elementos ---
const loginUser = document.getElementById("loginUser");               // input de usuario o email
const loginPassword = document.getElementById("loginPassword");       // input de contraseña

// Divs de errores
const errorLoginUser = document.getElementById("error-loginUser");
const errorLoginPassword = document.getElementById("error-loginPassword");
const alertaLogin = document.getElementById("alerta-login");

// --- Funciones de validación ---
function validarLoginUser() {
    errorLoginUser.textContent = "";

    if (!loginUser.value.trim()) {
        errorLoginUser.textContent = "Debes ingresar usuario o correo";
        return false;
    }
    return true;
}

function validarLoginPassword() {
    errorLoginPassword.textContent = "";

    if (!loginPassword.value) {
        errorLoginPassword.textContent = "La contraseña es obligatoria";
        return false;
    }
    return true;
}

// --- Validación al presionar el botón ---
function loginUsuario() {
    const u = validarLoginUser();
    const p = validarLoginPassword();

    if (u && p) {
        alertaLogin.textContent = "Datos listos para enviar ✅";
        alertaLogin.classList.add("text-green-500");
        alertaLogin.classList.remove("text-red-500");

        // Aquí podrías simular la conexión al servidor:
        // fetch("/api/login", { method: "POST", body: JSON.stringify({ user: loginUser.value, pass: loginPassword.value }) })
        //   .then(res => ...)
    } else {
        alertaLogin.textContent = "Corrige los errores ❌";
        alertaLogin.classList.add("text-red-500");
        alertaLogin.classList.remove("text-green-500");
    }
}

// --- Validación en tiempo real ---
loginUser.addEventListener("input", validarLoginUser);
loginPassword.addEventListener("input", validarLoginPassword);


//Seccin teclas:
// Selecciona todos los inputs dentro del formulario de login
const inputs = document.querySelectorAll("input");

// Recorre todos los inputs y agrega un listener para la tecla Enter
inputs.forEach((input, index) => {
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault(); // evita que intente enviar el formulario

            // Valida el campo actual antes de moverse
            if (input.id === "loginUser") validarLoginUser();
            if (input.id === "loginPassword") validarLoginPassword();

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

