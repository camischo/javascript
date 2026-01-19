function obtenerInformacion(){
    axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(function(response){
            let listaInformacion = document.getElementById('listaInformacion');
            console.log(response);
            for(let element of response.data){
                let newItem = document.createElement('li');
                newItem.innerText = element.title;
                listaInformacion.appendChild(newItem);
            }
        }).catch(function(error){
            console.error(error);
    });
}