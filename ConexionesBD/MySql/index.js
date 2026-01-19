//configurar con expressJs  el servidor
const express = require('express');
const app = express();

app.set('port', 3000);
app.listen(3000);

//llamar al componente MySQL
var mySql = require('mysql');

//establecer los parametros  de conexión
var connection = mySql.createConnection(
    {
        host: 'localhost',
        user: 'root',
        port: 3306,
        password: 'jardin4CA',
        database: 'test_javascript',
    }
);

//nos conectamos con la base
connection.connect();

//hacer el insert primero
connection.query('insert into cliente values( null, "Christian Camilo Schottlaender", 1, 12345, "cll 23 nro 12 - 129")',
    function (error, result) {
        if (error) throw error;
        console.log(result);
    }
);

//hacer la consulta
connection.query('select * from cliente',
    function (error, filas) {
        if (error) throw error;
        console.log(filas);
    }
);

//hacer modificac
connection.query('update cliente set genero = 0 , telefono = 9834 where identificador= 2',
    function (error, result) {
        if (error) throw error;
        console.log(result);
    }
);

//hacer la consulta
connection.query('select * from cliente',
    function (error, filas) {
        if (error) throw error;
        console.log(filas);
    }
);

//hacermos delete a un registro
connection.query('delete from cliente where identificador= 2',
    function (error, result) {
        if (error) throw error;
        console.log(result);
    }
);

//hacer la consulta
connection.query('select * from cliente',
    function (error, filas) {
        if (error) throw error;
        console.log(filas);
    }
);

//cerramos la conexión
connection.end();

