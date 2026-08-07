- - - Qué es dotenv? - - -
 dotenv es un módulo sin dependencias, disponible a través del gestor de paquetes npm, que carga variables de entorno desde un archivo .env process.env. Permite gestionar las configuraciones del entorno (contraseñas de bases de datos, claves API, puertos, etc) de forma eficiente, sin necesidad de incluirlas directamente en el código de la aplicación. Esto resulta útil al trabajar con datos confidenciales que no deben exponerse, como claves API secretas o credenciales de bases de datos. 

- - - Como se instala? - - -
 Para instalar dotenv se utiliza el siguiente comando en la terminal: "npm install dotenv --save"

- - - Como configurarlo? - - -
 Para configurar dotenv es necesario crear un archivo con el nombre '.env' y rellenarlo con los datos de las configuraciones del entorno, una vez hecho. Hay que llamar al paquete en LA PRIMERA LINEA de nuestro app.js, con el siguiente comando: "require('dotenv').config();" <- En caso de tener "commonjs" en el type del package.json, en el caso de usar "module", se reemplaza el require por un "import" y se remueven los paréntesis.

- - - Como acceder a las variables definidas en el .env desde el código? - - -
 Se utiliza el proceso global "process.env" para acceder a las variables del archivo .env desde el código, por ejemplo. Supongamos que en el .env escribo "PORT = 3000", para acceder a esta variable en el código se utiliza lo siguiente:
	"const puerto = process.env.PORT"
 Lo que le dará a "puerto" el valor que tiene "PORT"
 *(ANTES DE TODO ESTO SE DEBE HACER EL "require/import dotenv.config"!!)*