async function getCache() {
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts`,
            {
                method: "GET",
                cache : "default",
                //default => es igual que no poner encabezado, y usa la configuración predeterminada del servidor
                //no-cache => no utiliza cache, esto queire decir que siempre va ir a consultar al servidor
                //no-store => el servidor no va almacenar una copia en el cache
                //reload => descargar la copia que hay en el servidor
                //force-cache => el navegador solicita una copia al servidor
                //only-if-cached => el navegador solamente va utilizar la copia del servidor si esta diponible
                headers: {
                    "Content-Type": "application/json",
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

getCache();