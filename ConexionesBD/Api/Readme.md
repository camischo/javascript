-- crear una api que nos permite gestionar bases de datos
--1 incializamos un nuevo proyecto con el siguiente comando 
npm init -y
este nos dice cual es el archivo principal que se va usar index.js
-- creamos el archivo index.js
-- instalamos express
npm install express
-- instalar complemento de mongodb
npm install mongodb
-- despues de crear los post y get desde index.js, se levanta el servicio y se pueden consumir desde postman
-- pero para hacer el llamado hay que ejecutar el index.js
--el collection en postman permite consumir los dos servicios uno para crear y otro para obtener
ejemplo:
http://localhost:3000/clientes/