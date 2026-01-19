function validar() {
    let valor = document.getElementById("valor").value;
    let presupuesto = 10;
    let elementoRespuesta = document.getElementById("respuesta");

    if (valor <= presupuesto) {
        let cuantos = Math.floor(Number(presupuesto) / Number(valor));
        elementoRespuesta.textContent = "Si compre " + cuantos + " litro!!";
    }
    else {
        elementoRespuesta.textContent = "El presupuesto son " + presupuesto + " dolares!!";
    }
}