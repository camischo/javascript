//importar el framework express
const express = require("express");
const app = express();

//obtener el modulo de conexion.js
const mongoDB = require("./conexion");

//configurar nuestra api para que trabaje bajo el formato JSON
app.use(express.json());

//Definir un metodo get para obter los clientes de la base de datos
app.get("/clientes", (request, response) => {
    //obtener el listado de clientes
    mongoDB.conexionDB()
    .then((conexion)=>{
        const controlador  = conexion.db().collection('clientes');
        controlador.find().toArray()
        .then((filas) => response.send(filas )) 
        .catch((error)=> response.send(error)) ;
    })
})

//Definir metodo post para insertar
app.post("/clientes/create", (request, response) => {
    mongoDB.conexionDB()
    .then((conexion)=>{
        const controlador = conexion.db().collection("clientes");
        controlador.insertOne(request.body)
        .then(response.send("Nuevo registro creado."))
        .catch((error) => response.send(error));
    })
})

// iniciar el servidor en el puerto 3000
app.listen(3000,()=>{console.log("el servidor esta en linea")});