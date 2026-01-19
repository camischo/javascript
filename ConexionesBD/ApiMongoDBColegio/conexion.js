//configurar la conexión  para la base de datos de mongo db
const {MongoClient} = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017/colegio');

// Desarrollar una funcion para conectarse con la base y retornar el objeto que contine la conexión 
const conexionDB = () =>  {
    return client.connect()
    .then((dbClient)=> {return dbClient}) 
    .catch((error) => {return error}) 
}

//Exportar para ser usado en otro modulo
module.exports = {conexionDB}