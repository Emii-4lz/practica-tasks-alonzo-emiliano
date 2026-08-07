import { Router } from 'express';
import {
    obtenerTareas,
    obtenerUnaTarea,
    añadirTarea,
    editarTarea,
    eliminarTarea
} from '../controllers/task.controller.js';
import Task from '../models/task.js';

const router = Router();

router.get('/', obtenerTareas);
router.get('/:id', obtenerUnaTarea);
router.post('/', añadirTarea);
router.put('/:id', editarTarea);
router.delete('/:id', eliminarTarea);

export default router;