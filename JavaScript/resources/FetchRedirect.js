async function getRedirect() {
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts`,
            {
                method: "GET",
                redirect : "follow",
                //follow => valor por determinado, sigue la redireccion
                //error => rechaza la direccion, y arroja un error
                //manual => el navegar no sigue la dirección automaticamente, se le da un maneja manual. programando la redirección.
                headers: {
                    "Content-Type": "application/json"
                },
            },
        );

        if (!response.ok) {
            throw new Error("Error en la solicitud get" + response.status + " " + response.statusText);
        }

        let data = await response.json();

        console.log("registros", data);

    } catch (error) {
        console.error("Ha ocurrido un fallo con la consulta de registros: ", error);
    }

}

getRedirect();