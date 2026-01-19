function getNumero1() {
    return document.getElementById("numero1").value;
}

function getNumero2() {
    return document.getElementById("numero2").value;
}

function getResultado() {
    return document.getElementById("resultado").textContent;
}

function setResultado(resultado) {
    document.getElementById("resultado").textContent = resultado;
}

function sumar() {
    let resultado = Number(getNumero1()) + Number(getNumero2());
    setResultado(resultado);
}

function restar() {
    let resultado = Number(getNumero1()) - Number(getNumero2());
    setResultado(resultado);
}

function multiplicar() {
    let resultado = Number(getNumero1()) * Number(getNumero2());
    setResultado(resultado);
}

function dividir() {
    let resultado = Number(getNumero1()) / Number(getNumero2());
    setResultado(resultado);
}

function raizCuadrada() {
    let resultado = Math.sqrt(Number(getNumero1()));
    setResultado(resultado);
}

function potenciar() {
    let resultado = Math.pow(Number(getNumero1()), Number(getNumero2()));
    setResultado(resultado);
}

function valorAbsoluto() {
    console.log(getResultado());
    let resultado = Math.abs(Number(getResultado()));
    setResultado(resultado);
}

function random() {
    let minimo = Number(getNumero1());
    let maximo = Number(getNumero2());

    maximo = maximo + 1;

    let resultado = Math.random() * (maximo - minimo) + minimo;
    setResultado(resultado);
}

function round() {
    let resultado  = Math.round(Number(getResultado()));
    setResultado(resultado);
}

function piso() {
    let resultado = Math.floor(Number(getResultado()));
    setResultado(resultado);
}

function techo() {
    let resultado = Math.ceil(Number(getResultado()));
    setResultado(resultado);
}