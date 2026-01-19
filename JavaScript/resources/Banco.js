class Saldo {
    constructor(moneda, monto) {
        this.moneda = moneda;
        this.monto = monto;
    }
}

class Banco {
    constructor(banco, sucursal, titular, nro_cuenta, saldo, cbu, abierto) {
        this.banco = banco;
        this.sucursal = sucursal;
        this.titular = titular;
        this.nro_cuenta = nro_cuenta;
        this.saldo = saldo;
        this.cbu = cbu;
        this.abierto = abierto;
    }
}

let banco = new Banco();

fetch('resources/banco_resumen.json')
    .then(res => res.json())
    .then((salida) => {
            banco.banco = salida.banco;
            banco.sucursal = salida.sucursal;
            banco.titular = salida.titular;
            banco.nro_cuenta = salida.nro_cuenta;
            banco.cbu = salida.cbu;
            banco.abierto = salida.abierto;

            let arraySaldos = new Array();

            for (let saldoItem of salida.saldo) {
                let saldo = new Saldo(saldoItem.moneda, saldoItem.monto);
                arraySaldos.push(saldo);
            }
            banco.saldos = arraySaldos
            setInformation(); //se debe llenar desde aqui porque es una promesa y el objeto pueda que uan no se cree afuera :
        }
    );

function setInformation() {
    let elementoBanco = document.getElementById('bancoText');
    let elementoSucursal = document.getElementById('sucursal');
    let elementoTitular = document.getElementById('titular');
    let elementoNroCuenta = document.getElementById('nroCuenta');
    let elementoCbu = document.getElementById('cbu');
    let elementoAperutra = document.getElementById('apertura');
    let elementoSuldos = document.getElementById('saldos');

    elementoBanco.textContent = banco.banco;
    elementoSucursal.textContent = banco.sucursal;
    elementoTitular.textContent = banco.titular;
    elementoNroCuenta.textContent = banco.nro_cuenta;
    elementoCbu.textContent = banco.cbu;
    elementoAperutra.textContent = banco.abierto

    for (let saldo of banco.saldos) {
        let elementoRegistro = document.createElement('tr');
        let elementoCeldaMoneda = document.createElement('td');
        let elementoCeldaMonto = document.createElement('td');

        elementoCeldaMoneda.textContent = saldo.moneda;
        elementoCeldaMonto.textContent = saldo.monto;

        elementoRegistro.appendChild(elementoCeldaMoneda);
        elementoRegistro.appendChild(elementoCeldaMonto);

        elementoSuldos.appendChild(elementoRegistro);
    }


}