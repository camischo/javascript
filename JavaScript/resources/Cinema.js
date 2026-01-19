function recomendarPelicula() {
    let genero = document.getElementById("genero").value;
    let edad = document.getElementById("edad").value;
    let elementoPelicula = document.getElementById("pelicula");
    let peliculaRecomendad = "";

    switch (genero) {
        case 'Drama':
            if (edad < 13) {
                peliculaRecomendad = "Drama " + "-13"
            } else if (edad < 16) {
                peliculaRecomendad = "Drama " + "+13 -16"
            } else {
                peliculaRecomendad = "Drama " + "+16"
            }

            break;
        case 'Comedia':
            if (edad < 13) {
                peliculaRecomendad = "Comedia " + "-13"
            } else if (edad < 16) {
                peliculaRecomendad = "Comedia " + "+13 -16"
            } else {
                peliculaRecomendad = "Comedia " + "+16"
            }
            break;
        case 'Terror':
            if (edad < 13) {
                peliculaRecomendad = "Terror " + "-13"
            } else if (edad < 16) {
                peliculaRecomendad = "Terror " + "+13 -16"
            } else {
                peliculaRecomendad = "Terror " + "+16"
            }
            break;
        case 'Anime':
            if (edad < 13) {
                peliculaRecomendad = "Anime " + "-13"
            } else if (edad < 16) {
                peliculaRecomendad = "Anime " + "+13 -16"
            } else {
                peliculaRecomendad = "Anime " + "+16"
            }
            break;
        case 'Familiar':
            if (edad < 13) {
                peliculaRecomendad = "Familiar " + "-13"
            } else if (edad < 16) {
                peliculaRecomendad = "Familiar " + "+13 -16"
            } else {
                peliculaRecomendad = "Familiar " + "+16"
            }
            break;
    }

    elementoPelicula.textContent = peliculaRecomendad;


}