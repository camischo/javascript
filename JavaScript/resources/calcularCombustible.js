function calcularLitros() {
    var elementoResultado = document.getElementById("Resultado");
    var elementoKilometros = document.getElementById("Kilometros");
    var cantidadKilometros = Number(elementoKilometros.value);

    var cantidadLitros = cantidadKilometros / 8.8;

    elementoResultado.textContent = "Carga " + Math.cell(cantidadLitros) + " Litros de combustible";

}