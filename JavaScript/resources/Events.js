let elementButtonClick = document.getElementById("buttonClick");
let elementoTexto = document.getElementById("texto");
let elementoLinkGoogle = document.getElementById("linkGoogle");
let elementoTextoSoloNumeros = document.getElementById("solonumeros");
let elementoButtonMostrarMenu = document.getElementById("mostrarMenu");
let elementoMenu = document.getElementById("menu");
let elementoArrastrar = document.getElementById("arrastrar");


document.addEventListener("mousemove", function (event) {
    console.log("mousemove:", event.clientX, event.clientY);
})

elementoArrastrar.addEventListener("click", arrastrarObjeto);

elementButtonClick.addEventListener("click", function () {
    alert("gracias por el click");
});

elementButtonClick.addEventListener('mouseover', llenarTexto);

elementoLinkGoogle.addEventListener("click", evitarEnlace);

elementoTextoSoloNumeros.addEventListener('keydown', validaSoloNumeros);

elementoTextoSoloNumeros.addEventListener('keypress', function(event){
    console.log("Oprimio: " + event.key);
});

elementoButtonMostrarMenu.addEventListener('mouseover', mostrarMenu);

elementoButtonMostrarMenu.addEventListener('mouseout', ocultarMenu);

function llenarTexto(event) {
    elementoTexto.textContent = "evento: " + event.type + " Target: " + event.target + " Current-Target" + event.currentTarget + " Node: "+event.target.nodeName;
}

function evitarEnlace(event){
    event.preventDefault();
    alert('Enlace no habilitado');
}

function validaSoloNumeros(event){
    if(event.keyCode<45 ||event.keyCode>57){
        event.preventDefault();
    }
}

function mostrarMenu(){
    elementoMenu.style.display = "block";
}

function ocultarMenu(){
    elementoMenu.style.display = "none";
}

let estaArrastrando = false;
function arrastrarObjeto(event){
    elementoArrastrar.style.position = "absolute";
    elementoArrastrar.style.left = "500";
    elementoArrastrar.style.top = "700";
}