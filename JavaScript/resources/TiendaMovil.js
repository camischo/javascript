async function getMoviles() {
    let response = await fetch("https://my-json-server.typicode.com/fedegaray/telefonos/dispositivos",
        {
            method: "GET",
            cache: "no-cache",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    if (!response.ok) {
        throw new Error("Se presento un fallo en la petición get. ", response.status + " - " + response.statusText);
    }

    return await response.json();
}

async function getMovilesById(id) {
    let response = await fetch(`https://my-json-server.typicode.com/fedegaray/telefonos/dispositivos/${id}`,
        {
            method: "GET",
            cache: "no-cache",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    if (!response.ok) {
        throw new Error("Se presento un fallo en la petición get. ", response.status + " - " + response.statusText);
    }

    return await response.json();
}

async function updateMovilById(id, marca, modelo, color, almacenamiento, procesador) {
    let response = await fetch(`https://my-json-server.typicode.com/fedegaray/telefonos/dispositivos/${id}`,
        {
            method: "PUT",
            cache: "no-cache",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(
                {
                    marca: marca,
                    modelo: modelo,
                    color: color,
                    almacenamiento: almacenamiento,
                    procesador: procesador
                }
            )
        }
    );
    if (!response.ok) {
        throw new Error("Se presento un fallo en la petición get. ", response.status + " - " + response.statusText);
    }

    return await response.json();

}

async function addMovil(id, marca, modelo, color, almacenamiento, procesador) {
    let response = await fetch(`https://my-json-server.typicode.com/fedegaray/telefonos/dispositivos/`,
        {
            method: "POST",
            cache: "no-cache",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(
                {
                    marca: marca,
                    modelo: modelo,
                    color: color,
                    almacenamiento: almacenamiento,
                    procesador: procesador
                }
            )
        }
    );
    if (!response.ok) {
        throw new Error("Se presento un fallo en la petición get. ", response.status + " - " + response.statusText);
    }

    return await response.json();

}

async function removeMovilById(id) {
    let response = await fetch(`https://my-json-server.typicode.com/fedegaray/telefonos/dispositivos/${id}`,
        {
            method: "DELETE",
            cache: "no-cache",
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    if (!response.ok) {
        throw new Error("Se presento un fallo en la petición get. ", response.status + " - " + response.statusText);
    }

    return await response.json();
}

async function pintarTablaInicial() {
    let datos = await getMoviles();

    let tablaInicial = document.getElementById("tablaInicial");

    for (let movil of datos) {
        let tr = document.createElement("tr");
        let tdDelete = document.createElement("td");
        let buttonDelete = document.createElement("button");
        let tdId = document.createElement("td");
        let tdMarca = document.createElement("td");
        let tdModelo = document.createElement("td");
        let tdColor = document.createElement("td");
        let tdAlmacenamiento = document.createElement("td");
        let tdProcesador = document.createElement("td");

        tdId.textContent = movil.id;
        tdMarca.textContent = movil.marca;
        tdModelo.textContent = movil.modelo;
        tdColor.textContent = movil.color;
        tdAlmacenamiento.textContent = movil.almacenamiento;
        tdProcesador.textContent = movil.procesador;
        buttonDelete.id = movil.id
        buttonDelete.setAttribute("onclick", `eliminarMovil(${movil.id})`)

        tdDelete.appendChild(buttonDelete);

        tr.appendChild(tdDelete);
        tr.appendChild(tdId);
        tr.appendChild(tdMarca);
        tr.appendChild(tdModelo);
        tr.appendChild(tdColor);
        tr.appendChild(tdAlmacenamiento);
        tr.appendChild(tdProcesador);

        tablaInicial.appendChild(tr);
    }


}

async function traerFormularioById() {
    let tablaActualizar = document.getElementById("tablaActualizar");
    let idField = document.getElementById("id");
    let marcaField = document.getElementById("marca");
    let modeloField = document.getElementById("modelo");
    let colorField = document.getElementById("color");
    let almacenamientoField = document.getElementById("almacenamiento");
    let procesadorField = document.getElementById("procesador");

    let id = document.getElementById("idParaConsultar").value;
    let movil = await getMovilesById(id);

    idField.innerText = movil.id;
    marcaField.value = movil.marca;
    modeloField.value = movil.modelo;
    colorField.value = movil.color;
    almacenamientoField.value = movil.almacenamiento;
    procesadorField.value = movil.procesador;

    tablaActualizar.style.display = "compact";

}

async function actualizarEquipoById() {
    let id = document.getElementById("id").textContent;
    let marca = document.getElementById("marca").value;
    let modelo = document.getElementById("modelo").value;
    let color = document.getElementById("color").value;
    let almacenamiento = document.getElementById("almacenamiento").value;
    let procesador = document.getElementById("procesador").value;

    let response = await updateMovilById(
        id,
        marca,
        modelo,
        color,
        almacenamiento,
        procesador);

    alert("Se actulizo satisfactoriamente: " + response.marca);
}

async function agregarEquipo() {
    let marca = document.getElementById("marcaCreate").value;
    let modelo = document.getElementById("modeloCreate").value;
    let color = document.getElementById("colorCreate").value;
    let almacenamiento = document.getElementById("almacenamientoCreate").value;
    let procesador = document.getElementById("procesadorCreate").value;

    let response = await addMovil(
        marca,
        modelo,
        color,
        almacenamiento,
        procesador);

    alert("Se creo satisfactoriamente: " + response.marca);
}

async function eliminarMovil(id){
    let response  = await removeMovilById(id);
    alert("Se elimino satisfactoriamente: " + id);
}