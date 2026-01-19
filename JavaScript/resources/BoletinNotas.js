let arrayNotas = new Array(5);

function registrarNotas() {
    let trabajoEnClase = document.getElementById("trabajoEnClase").value;
    let tareas = document.getElementById("tareas").value;
    let quiz = document.getElementById("quiz").value;
    let evaluaciones = document.getElementById("evaluaciones").value;
    let evaluacionFinal = document.getElementById("evaluacionFinal").value;

    arrayNotas[0] = trabajoEnClase;
    arrayNotas[1] = tareas;
    arrayNotas[2] = quiz;
    arrayNotas[3] = evaluaciones;
    arrayNotas[4] = evaluacionFinal;
}

function mostrarNotas() {
    let elementoMotrarNotas = document.getElementById("mostrarResultadosLista");

    for (let nota of arrayNotas) {
        let itemAddList = document.createElement("li");
        itemAddList.innerText = nota;
        elementoMotrarNotas.appendChild(itemAddList);
    }

}

function promedio() {
    let elementoPromedio = document.getElementById("mostrarPromedio");
    let suma = 0;
    let promedio = 0;

    for (let indice = 0; indice < 5; indice++) {
        suma = suma + Number(arrayNotas[indice]);
    }

    promedio = suma / arrayNotas.length;

    elementoPromedio.textContent = "El promedio es: " + promedio;

}

function notaMayor() {
    let elementomostrarNotaMayor = document.getElementById("mostrarNotaMayor");

    let indice = 0;
    let notaMayor = 0;
    while (indice < arrayNotas.length) {
        if (arrayNotas[indice] > notaMayor) {
            notaMayor = arrayNotas[indice];
        }
        indice++;
    }
    elementomostrarNotaMayor.textContent = "La nota mayor es: " + notaMayor;

}

function aplazos() {
    let elementoHayAplazo = document.getElementById("hayAplazo");

    let nota = 0;
    let indice = 0;
    let hayAplazo = false;
    do {
        nota = arrayNotas[indice];
        if (nota < 3.6) {
            elementoHayAplazo.textContent = "hay aplazo en la nota: " + nota;
            hayAplazo = true;
            break;
        }
        indice++;
    }
    while (indice < arrayNotas.length)

    if (!hayAplazo) { 
        elementoHayAplazo.textContent = "No hay aplazo con notas menores a 3.6";
    }

}