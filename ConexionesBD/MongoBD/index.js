//configurar con expressJs  el servidor
const express = require('express');
const app = express();

app.set('port', 3000);
app.listen(3000);

//llamar al componente mongoClient del component mongoDB
var {mongoClient, MongoClient}  = require('mongodb')

//funcion asincrona para poder hacer llamados a la base de datos
async function usar(){
    //Crear nueva instancia de mongoClient
    const client = new MongoClient("mongodb://127.0.0.1:27017/mibase");

    //nos conectamos y hacermos nuestras peticiones
    try{
        const conexion = await client.connect();
        const controlador   = conexion.db().collection('clientes');

        let respuesta, filas, filtro;

        //insertar un nuevo cliente
        const nuevoCliente = {nombre: "Christian Schottlaender", genero: 0, telefono: 3123546488, domicilio:"Cll 32 N 2 a 11"}

        respuesta = await controlador.insertOne(nuevoCliente);
        console.log("insertado ", respuesta);

        //Realizar consultas
        filas = await controlador.find().toArray();
        console.log("Seleccion:", filas);

        //Actualizar 
        const cambiarCliente = {$set: {genero:1, telefono:2327991}};
        filtro = {nombre: "Christian Schottlaender"};

        respuesta = await controlador.updateOne(filtro, cambiarCliente);
        console.log("Actualizado:" , respuesta);

        //Realizar consulta 
        filtro = {genero:1};
        filas = await controlador.find(filtro).toArray();
        console.log("seleccion:" , filas);

        //Eliminar un registro
        filtro = {nombre:"Christian Schottlaender"};
        respuesta = await controlador.deleteOne(filtro);
        console.log("Eliminado:", respuesta );
        
        //Realizar consulta
        filas = await controlador.find(filtro).toArray();
        console.log("consulta: ", filas); 

    }
    catch(error){
        console.log("Error:", error);
    }

}

usar();