class Animal {
    constructor(nombre, peso, edad) {
        this._nombre = nombre;
        this._peso = peso;
        this._edad = edad;

    }

    get nombre() {
        return this._nombre;
    }

    set nombre(nombre) {
        this._nombre = nombre;
    }

    get peso() {
        return this._peso;
    }

    set peso(peso) {
        this._peso = peso;
    }

    get edad() {
        return this._edad;
    }

    set edad(edad) {
        this._edad = edad;
    }

    getInformacion() {
        return `nombre: ${this.nombre} - Peso (Kg): ${this.peso} - Edad: ${this.edad}`;
    }
}

class Perro extends Animal {
    constructor(nombre, peso, edad, raza) {
        super(nombre, peso, edad);
        this._raza = raza;
    }

    get raza() {
        return this._raza;
    }

    set raza(raza) {
        this._raza = raza;
    }

    getInformacion() {
        return `nombre: ${this.nombre} - Peso (Kg): ${this.peso} - Edad: ${this.edad} - Raza : ${this.raza}`;
    }
}

class Gato extends Animal {
    constructor(nombre, peso, edad, color) {
        super(nombre, peso, edad);
        this._color = color;
    }

    get color() {
        return this._color;
    }

    set color(color) {
        this._color = color;
    }

    getInformacion() {
        return `nombre: ${this.nombre} - Peso (Kg): ${this.peso} - Edad: ${this.edad} -  Color: ${this.color}`;
    }
}

class Conejo extends Animal {
    constructor(nombre, peso, edad, sexo) {
        super(nombre, peso, edad);
        this._sexo = sexo;
    }

    set sexo(sexo) {
        this._sexo = sexo;
    }

    get sexo() {
        return this._sexo;
    }

    getInformacion() {
        return `nombre: ${this.nombre} - Peso (Kg): ${this.peso} - Edad: ${this.edad} - Sexo: ${this.sexo}`;
    }
}

let perro = new Perro("Tommy", 25, 12, "Chanda");
let gato = new Gato("Niña", 5, 6, "Blanco");
let conejo = new Conejo("Tomas", 3, 20, "Masculino");

let arregloAnimales = [];
arregloAnimales.push(perro, gato, conejo);

function informacion() {

    let informacion = document.getElementById('animals');

    for (let animal of arregloAnimales) {
        let elementoAnimal = document.createElement("li");
        elementoAnimal.innerText = animal.getInformacion();
        informacion.appendChild(elementoAnimal);
    }
}