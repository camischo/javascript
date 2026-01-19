function generarTiendas() {

    let elementoCantidadTiendas = document.getElementById("CantidadTiendas");
    let elementoContenedorTiendas = document.getElementById("TiendasContenedor");
    let cantidadTiendas = Number(elementoCantidadTiendas.value);

    for (let indice = 1; indice <= cantidadTiendas; indice++) {

        let elementoParrafo = document.createElement("p");
        let elementoLabel = document.createElement("lable");
        let elementoInput = document.createElement("input");

        elementoParrafo.setAttribute("id", "p" + indice);
        elementoLabel.setAttribute("id", "label" + indice);
        elementoLabel.setAttribute("for", "input" + indice);
        elementoLabel.innerText = "Ingresa el valor en ventas para la tienda: " + indice;
        elementoInput.setAttribute("id", "input" + indice);
        elementoInput.setAttribute("type", "number");

        elementoParrafo.appendChild(elementoLabel);
        elementoParrafo.appendChild(elementoInput);
        elementoContenedorTiendas.appendChild(elementoParrafo);

    }

}

function getTiendas() {
    let tiendas = new Array();

    let elementoContenedorTiendas = document.getElementById("TiendasContenedor");

    for (let parrafos of elementoContenedorTiendas.children) {
        let inputTiendaId = parrafos.children[1].getAttribute("id"); //obtiene el id de los inputs para agregar al arreglo a retornar
        tiendas.push(inputTiendaId);
    }

    return tiendas;
}

function calcular() {
    let tiendas = getTiendas();

    let elementoSalida = document.getElementById("parrafoSalida"); 

    let ventas = new Array();

    for (let tienda of tiendas) {

        ventas.push(extreValorElementosVentas(tienda));

    }

    console.log(ventas);

    let totalVentas = sumar(ventas);
    let ventaMayor = ventaMayorEs(ventas);
    let ventaMenor = ventaMenorEs(ventas);

    let mensaje = "El total de ventas fue:" + totalVentas +
        " / Venta mayor: " + ventaMayor +
        " / Venta menor: " + ventaMenor;


    elementoSalida.textContent = mensaje;

    let inputConVentaMenor = getInputByValue(ventaMenor);
    let inputConVentaMayor = getInputByValue(ventaMayor);

    inputConVentaMayor.className = "ventaMayor";
    inputConVentaMenor.className = "ventaMenor";
    //inputConVentaMayor.setAttribute("style", "background-color: green; color:white;");
    //inputConVentaMenor.setAttribute("style", "background-color: red; color:white;");

}

function ventaMayorEs(items) {
    let mayor = 0;

    for (let item of items) {
        if (Number(item) > mayor) {
            mayor = Number(item)
        }
    }
    return mayor;
}

function ventaMenorEs(items) {
    let menor = items[0];

    for (let item of items) {
        if (Number(item) < menor) {
            menor = Number(item)
        }
    }
    return menor;
}

function sumar(items) {
    let suma = 0;

    items.forEach(
        function (venta) { suma = suma + Number(venta) }
    );
    return suma;
}

function extreValorElementosVentas(ventas) {
    let elemntoVenta = document.getElementById(ventas);
    return Number(elemntoVenta.value);
}

function getInputByValue(value){
    let elementosInput = document.getElementsByTagName("input");

    for(let input of elementosInput){
        if(input.value == value){
            return input;
        }
    }

}