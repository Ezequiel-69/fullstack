// Que sea un String, No null
function notNullString(value) {
    if (value === null || value === undefined || value.trim() === "") {
        return false;
    }
    return true;
}

// Que sea un numero positivo, No null
function notNullPositiveNumber(value) {
    if (value === null || value === undefined || isNaN(value) || value <= 0) {
        return false;
    }
    return true;
}

// Que sea un numero negativo, No null
function notNullPositiveNumber(value) {
    if (value === null || value === undefined || isNaN(value) || value >= 0) {
        return false;
    }
    return true;
}

// Usuario admin de ejemplo (se guarda como objeto independiente)
let usuariosAdmin = {
    "correo": "jeremias.silva.ale@gmail.com",
    "usuario": "jere",
    "password": "1234",
    "estado": true
};
// Manda los datos del usuario admin al localStorage
localStorage.setItem("DatosUsuario", JSON.stringify(usuariosAdmin));

console.log("se cargo correctamente mi script ");
console.log(localStorage);

// Registro de usuario
function registroUsuario() {
    // Obtener valores de los inputs
    let usuario = document.getElementById("usuario").value.trim();
    let correoElectronico = document.getElementById("correoElectronico").value.trim();
    let password1 = document.getElementById("password1").value;
    let password2 = document.getElementById("password2").value;

    // Recuperar usuarios desde localStorage (si no hay, crear array vacío)
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verificar si el correo ya está registrado
    let existe = usuarios.some(usuario => usuario.correoElectronico === correoElectronico);

    // Validaciones
    if (!usuario || !correoElectronico || !password1 || !password2) {
        alert("Todos los campos deben ser llenados");
        return;
    }

    if (password1 !== password2) {
        alert("Las contraseñas no coinciden");
        return;
    }

    if (existe) {
        alert("El correo ingresado ya está registrado");
        return;
    }

    // Crear nuevo usuario
    let nuevoUsuario = {
        usuario: usuario,
        correoElectronico: correoElectronico,
        password: password1
    };

    // Guardar en el array y actualizar localStorage
    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    console.log("Usuario registrado con éxito");
    console.log(usuario,correoElectronico,password1,password2);
    alert("Usuario registrado con éxito ,volviendo al login.");
    window.location.href = "login.html";
}

function loginUsuario() {
    let loginUser = document.getElementById("loginUser").value.trim();
    let loginPassword = document.getElementById("loginPassword").value;

    // Recuperar lista de usuarios
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    console.log(usuarios);
    // Buscar coincidencia por correo o nombre
    let usuarioEncontrado = usuarios.find(usuario => 
        (usuario.correoElectronico === loginUser || usuario.usuario === loginUser) 
        && usuario.password === loginPassword
    );

    if (usuarioEncontrado) {
        alert("Bienvenido " + usuarioEncontrado.usuario);
        // Redirigir al index.html
        window.location.href = "index.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}