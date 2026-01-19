async function crearPost(titulo, contenido) {
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts`,
            {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(
                    {
                        title: titulo,
                        body: contenido,
                        userId: 1
                    })
            }
        );

        if (!response.ok) {
            throw new Error("Error en la solicitud post" + response.status + " " + response.statusText);
        }

        let data = await response.json();

        console.log("registro creado:" , data);

    } catch (error) {
        console.error("Ha ocurrido un fallo con la creación del registro: ", error);
    }

}

crearPost("mi titulo de ejemplo", "mi contenido de ejemplo");