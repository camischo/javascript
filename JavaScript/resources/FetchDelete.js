async function deleted() {
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/5`,
            {method: "DELETE"}
        );

        if (!response.ok) {
            throw new Error("Error en la solicitud delete" + response.status + " " + response.statusText);
        }

        let data = await response.json();

        console.log("registro eliminado:", data);

    } catch (error) {
        console.error("Ha ocurrido un fallo con la eliminación del registro: ", error);
    }

}

deleted("mi titulo de ejemplo", "mi contenido de ejemplo");