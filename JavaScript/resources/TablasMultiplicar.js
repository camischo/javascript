function multiplicar() {
    let elementoTablaMul = document.getElementById("tabla");
    let elementoListaTabla = document.getElementById("listaTabla");

    let tablaMul = Number(elementoTablaMul.value);

    for (let indice = 0; indice <= 10; indice++) {
        let mulplicado = tablaMul * indice;

        let resultado = tablaMul + " * " + indice + " = " + mulplicado;

        let item = document.createElement("li");
        item.innerText = resultado;

        elementoListaTabla.appendChild(item);
    }
}