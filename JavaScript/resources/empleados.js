let ArrayEmpleados = new Array();

function Empleado(legajo, nombre, apellido, fechaNacimiento, cargo) {
    this.legajo = legajo;
    this.nombre = nombre;
    this.apellido = apellido;
    this.fechaNacimiento = fechaNacimiento;
    this.cargo = cargo;
}

function registrarEmpleado() {
    let elementoLegajo = document.getElementById("id_Legajo");
    let elementoNombre = document.getElementById("id_Nombre");
    let elementoApellido = document.getElementById("id_Apellido");
    let elementoFechaNacimiento = document.getElementById("id_F_Nacimiento");
    let elementoCargo = document.getElementById("id_Cargo");

    let empleado = new Empleado(
        elementoLegajo.value,
        elementoNombre.value,
        elementoApellido.value,
        elementoFechaNacimiento.value,
        elementoCargo.value);
    ArrayEmpleados.push(empleado);

    alert("Empleado registrado");
}

function searchEmployed() {
    let elementDivResult = document.getElementById("Results");

    for (let employed of ArrayEmpleados) {
        let result = "";
        let elementResult = document.createElement("p");
        for (let property in employed) {
            result = result + " " + property + " : " + employed[property];
        }
        elementResult.textContent = result;
        elementDivResult.appendChild(elementResult);
    }


}