// 1. Declaramos las variables fuera para que no se reinicien a 0 en cada click
let puntosUsuario = 0;
let puntosPC = 0;

function jugar(eleccionUsuario) {
    const opciones = ["piedra", "papel", "tijera"];
    const eleccionComputadora = opciones[Math.floor(Math.random() * 3)];

    let resultado = "";

    if (eleccionUsuario === eleccionComputadora) {
        resultado = "¡Es un empate! 🤝";
    } else if (
        (eleccionUsuario === "piedra" && eleccionComputadora === "tijera") ||
        (eleccionUsuario === "papel" && eleccionComputadora === "piedra") ||
        (eleccionUsuario === "tijera" && eleccionComputadora === "papel")
    ) {
        resultado = "¡Ganaste! 👍";
        puntosUsuario++; // 2. Sumamos 1 punto al usuario
    } else {
        resultado = "¡Perdiste! 😒";
        puntosPC++; // 3. Sumamos 1 punto a la PC
    }

    // 4. Actualizamos los textos de los mensajes
    document.getElementById("mensaje").innerText = resultado;
    document.getElementById("detalle").innerText = `Elegiste ${eleccionUsuario} y la PC eligió ${eleccionComputadora}`;

    // 5. IMPORTANTE: Actualizamos los números en el marcador del HTML
    // Asegúrate de que en tu HTML existan los IDs "puntos-usuario" y "puntos-pc"
    if(document.getElementById("puntos-usuario")) {
        document.getElementById("puntos-usuario").innerText = puntosUsuario;
    }
    if(document.getElementById("puntos-pc")) {
        document.getElementById("puntos-pc").innerText = puntosPC;
    }
}