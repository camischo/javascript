let audio = document.getElementById('audio');
let playList = document.getElementById('playList');

playList.addEventListener("change", cambiarCancion);

function cambiarCancion() {
    let song = playList.value;
    audio.src = 'resources/' + song;
    audio.play();

    //Creamos un evento personalizados llamado cambioDeCancion
    let evento = new CustomEvent('cambioDeCancion')
    audio.dispatchEvent(evento);
}

//aqui el listering que se disparara
audio.addEventListener('cambioDeCancion', mostrarCancion);

function mostrarCancion() {
    console.log("la cancion actual es"+playList.value);
}