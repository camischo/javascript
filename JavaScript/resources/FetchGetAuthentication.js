async function getAuthentication() {
    let usuario = 'camischo';
    let password = 'camischo4';
    let token = 'miToken';
    try {
        let response = await fetch(
            `https://jsonplaceholder.typicode.com/posts`,
            {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer` + token //Autenticatoin with Bearer
                    //'Authorization': `Basic` + btoa(usuario + ":" + password) //autentication with Basic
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

getAuthentication();