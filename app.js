import express from 'express';
import sequelize from './src/config/database.js';
import Task from './src/models/task.js';
import User from './src/models/user.js';
import taskRoutes from './src/routes/task.routes.js';
import userRoutes from './src/routes/user.routes.js';
import { use } from 'react';

const app = express();
const PORT = 3000;

app.use(express.json());


app.use('/api', userRoutes);
app.use('/api', taskRoutes);

app.get('/', (req, res) => {
    res.send('¡El servidor funciona y las rutas están cargadas!');
});

async function startServer() {
    try {
        await sequelize.sync({ alter: true });
        console.log('La conexion funciona.');

        app.listen(PORT, () => {
            console.log(`Servidor ejecutandose en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error('No se pudo.', error);
    }
}

startServer();