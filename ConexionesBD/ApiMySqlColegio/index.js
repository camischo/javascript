const mysql = require("./conexion")
const app = express();


app.get("/estudiantes", (request, response) => {
    mysql.connection.query("select * from estudiante", function (error, results){

    });
});

//Definir un metodo get para obter los estudiantes de la base de datos
app.get("/estudiantes/:legajo", (request, response) => {
    //obtener el listado de estudiantes
    const legajoEstudiante = request.params.legajo;
    mysql.connection.query("select * from estudiante where legado = legajoEstudiante", function (error, results){

    })
})