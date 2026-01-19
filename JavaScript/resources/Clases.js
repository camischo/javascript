//Declaración de clases
class Papel{
    constructor(alto, ancho){
        this.alto = alto;
        this.ancho = ancho;
    }
}


//Expresion de clase ANONIMA
let Hoja = class{
    constructor(alto, ancho){
        this.alto = alto;
        this.ancho = ancho;
    }
}

//Expresion de clase NOMBRADA
let Carta = class Carta{
    constructor(alto, ancho){
        this.alto = alto;
    }
}

//Crear objeto de la clase
let miPapel = new Papel(20, 10);
alert(miPapel.alto);

//CREACION DE CLASES Y SUBCLASES [HERENCIA]
class Deportista{
    constructor(nombre, edad, altura, peso){
        this.nombre = nombre;
        this.edad = edad;
        this.altura = altura;
        this.peso = peso;
    }
}

class Futbolista extends Deportista{
    constructor(nombre, edad, altura, peso, posicion, goles){
        super(nombre, edad, altura, peso);
        this.posicion = posicion;
        this.goles = goles;
    }
}

class Basquetista extends Deportista{
    constructor(nombre, edad, altura, peso, posicion){
        super(nombre, edad, altura, peso);
        this.posicion = posicion;
    }


}

