function menejoArrays(){
    let amigos = new Array();
    amigos = ['Ihan', 'Keileth', 'Aidan', 'Carolina','Pedro'];

    console.log(amigos);

    amigos.push('Tommy'); //Agregar 

    console.log(amigos);

    let cantidadAmigos = amigos.length

    console.log(cantidadAmigos);

    console.log(amigos.indexOf('Aidan'));//el indice donde esta

    let amigoEliminado = amigos.pop(); //Elimina ultimo amigo

    console.log(amigoEliminado);

    amigoEliminado = amigos.shift();//Elimina el primero

    console.log(amigoEliminado);

    amigos.unshift('Ihan'); //Agrega al comienzo un amigo

    console.log(amigos);

    amigos.splice(2,1); //elimina 1 amigo que esta en la posición 2

    console.log(amigos);

    amigos.forEach(function(item){console.log(item)}); //recorre el arreglo, es como el stream de java

    amigos.forEach(function(item, index){console.log(index + "- "+ item)}); //recorre el arreglo, y muestra el indice

}