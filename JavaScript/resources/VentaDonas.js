function calcular() {
    let elementoSalida = document.getElementById("parrafoSalida");


    let ventas = new Array();

    ventas[0] = extreValorElementosVentas("ventaTienda1");
    ventas[1] = extreValorElementosVentas("ventaTienda2");
    ventas[2] = extreValorElementosVentas("ventaTienda3");
    ventas[3] = extreValorElementosVentas("ventaTienda4");
    ventas[4] = extreValorElementosVentas("ventaTienda5");

    console.log(ventas);

    let totalVentas = sumar(ventas);
    let ventaMayor = ventaMayorEs(ventas);
    let ventaMenor = ventaMenorEs(ventas);

    let mensaje = "El total de ventas fue:" + totalVentas + 
                    " / Venta mayor: "+ ventaMayor + 
                    " / Venta menor: "+ ventaMenor ;
    

    elementoSalida.textContent = mensaje ;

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