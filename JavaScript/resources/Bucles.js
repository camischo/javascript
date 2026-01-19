function usoFor() {
    let elementoCantidad = document.getElementById("cantidad");
    let elementoMensaje = document.getElementById("mensaje");
    let elementoResultado = document.getElementById("resultado");
    let resultado = "";

    let cantidad = Number(elementoCantidad.value);

    for (let indice = 1; indice <= cantidad; indice++) {

        mensaje = elementoMensaje.value;
        resultado = resultado + mensaje + '\n';

    }

    console.log(resultado);
    elementoResultado.textContent = resultado;

}

function generar() {
    let elementoTabla = document.getElementById("tabla");
    let elementResultado = document.getElementById("result");
    let tablaGen = Number(elementoTabla.value);
    let indice = 1;
    do {
        let item = document.createElement("li");
        item.innerText = tablaGen + "*" + indice + "=" + (indice * tablaGen);
        elementResultado.appendChild(item);
        indice++;
    } while (indice <= 10);
}

function serie() {
    let elementoHasta = document.getElementById("hasta");
    let elementoResultado = document.getElementById("resultadoFinal");
    let hasta = Number(elementoHasta.value);

    let actual = 1;
    let anterior = 0;
    let fibonaci = 0;
    let resultado = anterior + " " + actual ;

    while (actual <= hasta) {

        fibonaci = anterior + actual;
        
        anterior = actual;
        actual = fibonaci;


        resultado = resultado + " " + fibonaci;
    }

    elementoResultado.textContent = resultado;
}

function iterar(){
    let arrayl = ['Maria', 'Pedro' , 'Caro', 'Tomy'];
    let elementListaOrdenada = document.getElementById("listaIterable");

    for (let nombre of arrayl){

        let item = document.createElement("li");

        item.innerText=nombre;

        elementListaOrdenada.appendChild(item);
    }

}

function breakWithEtiqueta(){
    let array2 = [ [1,2,3] ,[4,5,6] , [7,8,9] ,[10,11,12] ];
    let elementoCortar = document.getElementById("cortar");
    let resultados = document.getElementById("resultados");
    let cortar = Number(elementoCortar.value);
    let salida ="";

    etiquetaLoop1:
    for (let arreglo1 of array2 ){
        for (let item of arreglo1){
            if(item == cortar){
                break etiquetaLoop1;
            }else{
                salida = salida + item + " - ";
            }
        }

    }

    resultados.textContent = salida;

}