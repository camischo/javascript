let socket = new WebSocket("ws://localhost:8080");
let mensajeIngresado = document.getElementById("mensaje");
let botonEnviar = document.getElementById("enviar");

function mostrarMensaje(mensaje){
    let contenedorMensaje = document.getElementById("Chat");
    let elementoMensaje = document.createElement("p");

    elementoMensaje.innerText = mensaje;
    contenedorMensaje.appendChild(elementoMensaje);
}

botonEnviar.onclick = function () {
    let mensaje = mensajeIngresado.value;
    mostrarMensaje(mensaje);
    socket.send(mensaje);
}

socket.onmessage = function (e) {
    let mensaje = e.data;
    mostrarMensaje(mensaje);
}

//Como no existe un server socket que reciba el mensaje, no es un flujo completo.