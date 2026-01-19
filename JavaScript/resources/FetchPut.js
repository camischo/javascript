async function update(titulo, contenido) {
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/5`,
            {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(
                    {
                        title: titulo,
                        body: contenido
                    })
            }
        );

        if (!response.ok) {
            throw new Error("Error en la solicitud put" + response.status + " " + response.statusText);
        }

        let data = await response.json();

        console.log("registro actualizado:" , data);

    } catch (error) {
        console.error("Ha ocurrido un fallo con la actualización del registro: ", error);
    }

}

update("mi titulo de ejemplo", "mi contenido de ejemplo");