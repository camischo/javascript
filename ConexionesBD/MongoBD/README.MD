- SE DEBE INSTALAR MOGO DB, CREAR UNA CONEXION EN LA APLCACIÓN DE MONGO
- SE DEBEN CREAR LOS ARRAYS U OBJETOS EN MONGO

-- EN VARIABLES DEL SISTEMA SE AGREGA EN EL "PATH" LA RUTA DEL bin DONDE ESTA INSTALADO MONGO EN ESTE CASO "C:\Program Files\MongoDB\Server\8.0\bin"

-- Desde la terminal nos dirigimos a la carpeta del proyecto 
-- inicializamos un nuevo proyecto npm con el comando  y crea el package.json
npm init -y 
-- al crear el package indica que se debe crear un index.js hay que crearlo

-- hay que instalar express
npm install express

-- hay que instalar el complemento de mongoDB
npm install mongodb

-- empezar a editar el index.js para crear la conexión con express a mongo db