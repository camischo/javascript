const mysql = require("mysql")
const connection = mysql.createConnection(
     {
        host: 'localhost',
        user: 'root',
        port: 3306,
        password: 'jardin4CA',
        database: 'js_colegio',
    }
);

connection.connect(
    function (error){
        if (error) throw error;
        console.log("Conectado a la base de datos");
    }
)

module.exports = {connection};