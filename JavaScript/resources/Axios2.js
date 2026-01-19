let datos = {
    title: 'Nuevo Post',
    body: 'Mi Contenido'
}

//los interceptos son para interrumpir los request, por ejemplo para inplantar un token como el siguiente,
//los interceptos aplican para los request de aqui en adelante
//este interceptor es para ejecutar antes del request
let mi_token = 'Este es mi token';
axios.interceptors.request.use(
    (config) => {
        config.headers.Authorization = `Bearer ${mi_token}`;
        return config;
    }, (error) => {
        return Promise.reject(error);
    }
);

//este interceptor es para cuando es response, de ejemplo le agregamos un nuevo campo;
axios.interceptors.response.use(
    (respuesta) => {
        respuesta.data.nuevoCampo = "Nuevo campo";
        return respuesta;
    }, (error) => {
        return Promise.reject(error);
    }
);


function get() {
    axios
        .get('https://jsonplaceholder.typicode.com/posts')
        .then(respuesta => setParrafo(JSON.stringify(respuesta)))
        .catch(error => setParrafo("error" + error));
}

function post() {
    axios
        .post('https://jsonplaceholder.typicode.com/posts', datos)
        .then(respuesta => setParrafo("Post creado" + JSON.stringify(respuesta)))
        .catch(error => setParrafo("error" + error));
}

function requestSimultaneos() {
    let resultado = '';

    let pedido1 = axios.get('https://jsonplaceholder.typicode.com/posts/1');
    let pedido2 = axios.get('https://jsonplaceholder.typicode.com/posts/2');
    let pedido3 = axios.get('https://jsonplaceholder.typicode.com/posts/3');
    let pedido4 = axios.get('https://jsonplaceholder.typicode.com/posts/4');

    //con axios se puede hacer asi:
    axios.all([pedido1, pedido2, pedido3, pedido4])
        .then(axios.spread((respuesta1, respuesta2, respuesta3, respuesta4) => {
                resultado = resultado + JSON.stringify(respuesta1) + '<br><br>'
                resultado = resultado + JSON.stringify(respuesta2) + '<br><br>'
                resultado = resultado + JSON.stringify(respuesta3) + '<br><br>'
                resultado = resultado + JSON.stringify(respuesta4) + '<br><br>'
                setParrafo(resultado);
            }
        ))
        .catch(error => {
            setParrafo("error" + error)
        });

    //pero tambien se puede crear una promesa y pasarle los request
    /**
     Promise.all([pedido1, pedido2, pedido3, pedido4])
     .then(axios.spread((respuesta1, respuesta2, respuesta3, respuesta4) => {
     resultado = resultado + JSON.stringify(respuesta1) + '<br><br>'
     resultado = resultado + JSON.stringify(respuesta2) + '<br><br>'
     resultado = resultado + JSON.stringify(respuesta3) + '<br><br>'
     resultado = resultado + JSON.stringify(respuesta4) + '<br><br>'
     setParrafo(resultado);
     }
     ))
     .catch(error => {
     setParrafo("error" + error)
     });

     **/
}

function setParrafo(text) {
    let p = document.getElementById('response');
    p.innerHTML = text;
}
