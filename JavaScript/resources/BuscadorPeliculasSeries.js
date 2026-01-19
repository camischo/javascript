class PeliculaSerie {
    constructor(nombre, sinopsis) {
        this.nombre = nombre;
        this.sinopsis = sinopsis;
    }
}

let elementoTipo = document.getElementById("tipo");
let elementoBuscador = document.getElementById("buscador");
let elementoBuscar = document.getElementById("buscar");
let caracterNoValido = document.getElementById("caracterNoValido");
let elementoLista = document.getElementById("lista");
let tipo;
let lista = [];

elementoTipo.addEventListener("change", cambioTipo);
elementoBuscador.addEventListener("keypress", validarInput);
elementoBuscar.addEventListener("click", buscarPeliculaSerie);
elementoBuscar.addEventListener("activarDesactivar", activarDesactivar);

function cambioTipo(event) {
    tipo = event.target.value;
    console.log(tipo);
}

function validarInput(event) {
    var RegExpression = /^[a-zA-Z0-9\s]*$/;
    if (!RegExpression.test(event.key)) {
        event.preventDefault();
        caracterNoValido.innerText = `el caracter ${event.key} no es valido.`;
    } else {
        caracterNoValido.innerText = ``;
    }

    let activarDesactivar = new CustomEvent("activarDesactivar");
    elementoBuscar.dispatchEvent(activarDesactivar);
}

function activarDesactivar() {
    if (elementoBuscador.value !== '') {
        elementoBuscar.style.display = 'block';
    } else {
        elementoBuscar.style.display = 'none';
    }
}

function buscarPeliculaSerie() {
    if (tipo === 'Pelicula') {
        listarPeliculas();
    } else if (tipo === 'Serie') {
        listarSeries();
    }
}

function listarPeliculas() {
    lista = [];
    let peliculaABuscar = elementoBuscador.value.toUpperCase();
    fetch('resources/peliculas.json')
        .then(response => response.json())
        .then((data) => {
            for (let item of data.data) {
                if (item.nombre.startsWith(peliculaABuscar)) {
                    let pelicula = new PeliculaSerie(item.nombre, item.sinopsis);
                    lista.push(pelicula);
                }
            }
            listarItems();
        });

}

function listarSeries() {
    lista = [];
    let peliculaABuscar = elementoBuscador.value.toUpperCase();
    fetch('resources/series.json')
        .then(response => response.json())
        .then((data) => {
            for (let item of data.data) {
                if (item.nombre.startsWith(peliculaABuscar)) {
                    let serie = new PeliculaSerie(item.nombre, item.sinopsis);
                    lista.push(serie);
                }
            }
            listarItems();
        });

}

function listarItems() {
    for (let item of lista) {
        let parrafo = document.createElement("p");
        parrafo.id = item.nombre;
        parrafo.innerHTML = item.sinopsis;
        parrafo.style.display = 'none';

        let itemNuevo = document.createElement("li")
        itemNuevo.innerHTML = item.nombre;

        itemNuevo.addEventListener('mouseover', function () {
            let parrafo = document.getElementById(item.nombre);
            parrafo.style.display = 'block';
        });

        itemNuevo.addEventListener('mouseout', function () {
            let parrafo = document.getElementById(item.nombre);
            parrafo.style.display = 'none';
        });

        itemNuevo.appendChild(parrafo);

        elementoLista.appendChild(itemNuevo);
    }
}

