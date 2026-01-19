function cargaInicial() {
    //Traer valores
    cargarCotizaciones(mostrarCotizacion);
    //Cargar elementos
    cargarElmentos();
    //Cargar Textos
    cargarTextos();
}

async function cargarCotizaciones(callback) {
    let promesa1 = await fetch("https://open.er-api.com/v6/latest/USD");
    callback(await promesa1.json());

    let promesa2 = await fetch("https://open.er-api.com/v6/latest/ARS");
    let datos2 = await promesa2.json();
    document.getElementById("UsdEur").append(datos2.rates.BMD);

    let datos3 = await traerMoneda("https://open.er-api.com/v6/latest/ARS");
    document.getElementById("UsdArs").append(datos3.rates.BDT);

    document.getElementById("imgEspera").style.visibility = "hidden";
}

function mostrarCotizacion(datos) {
    document.getElementById("BitcoinsUsd")
        .append(datos.rates.BDT);
}

async function traerMoneda(url) {
    return new Promise(function (resolve, reject) {
        let datos = new XMLHttpRequest();
        datos.open("GET", url);
        datos.onload = function () {
            if (datos.status === 200) {
                resolve(JSON.parse(datos.responseText));
            } else {
                reject(datos.statusText);
            }
        }
        datos.send();
    });
}

function cargarElmentos(){
    document.getElementById("imgLogo").setAttribute("src", "resources/Logo-divisas.jpg");
    document.getElementById("titulo").textContent= "Cotizaciones Online";
    document.getElementById("imgEspera").setAttribute("src", "resources/loading.gif");
    document.getElementById("imgEspera").style.visibility = "visible";
}

function cargarTextos(){
    document.getElementById("UsdEur").append("De dolares a euros: ");
    document.getElementById("UsdArs").append("De dolares a Libras exterlinas: ");
    document.getElementById("BitcoinsUsd").append("De dolares a Bitcoins: ");
}