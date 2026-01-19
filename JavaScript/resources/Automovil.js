function Automovil(marca, modelo, color, anio, titular){
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
    this.anio = anio;
    this.titular = titular;
}

let renaultLogan = new Automovil("Renault", "Logan", "Blanco", 2019, "Christian Camilo Schottlaender Castro");
let kiaCerato = new Automovil("Kia", "Cerato", "Negro", 2016 , "Carolina Rincon");
let toyotaCorolla = new Automovil("Toyota", "Corolla", "Blanco", 2018, "Ihan Camilo Schottlaender");
let audiA4 = new Automovil("Audi", "A4", "Blanco", 2018, "Keileth Camilo Schottlaender");

let automoviles = [renaultLogan, kiaCerato, toyotaCorolla, audiA4];

Automovil.prototype.venderAutomovil = function(titular){
    console.log("El titular " + this.titular + " ha vendido el automovil " + this.marca + " " + this.modelo + " a " + titular);
    this.titular = titular;
}

Automovil.prototype.verAutomovi = function(){
    console.log("Marca: " + this.marca + " Modelo: " + this.modelo + " Año: " + this.anio + " Titular: " + this.titular);
    return `${this.marca} - ${this.modelo} - ${this.anio} - ${this.titular}`
}

Automovil.prototype.encender = function(){
    alert("El automovil: " + this.marca + " " + this.modelo + " ha sido encendido");
}

function verAutos(){
    let lista = document.getElementById("listaAutos");
    lista.innerHTML = "";
    for (let auto of automoviles) {
        let item = document.createElement("li");
        item.textContent = auto.verAutomovi();
        lista.appendChild(item);
    }
}