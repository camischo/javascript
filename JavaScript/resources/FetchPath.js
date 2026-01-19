async function path(titulo) {
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/5`,
            {
                method: "PATH",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(
                    {
                        title: titulo
                    })
            }
        );

        if (!response.ok) {
            throw new Error("Error en la solicitud path" + response.status + " " + response.statusText);
        }

        let data = await response.json();

        console.log("registro actualizado:" , data);

    } catch (error) {
        console.error("Ha ocurrido un fallo con la path del registro: ", error);
    }

}

path("mi titulo de ejemplo");