import { Router } from 'express';
import {
    obtenerTareas,
    obtenerUnaTarea,
    añadirTarea,
    editarTarea,
    eliminarTarea
} from '../controllers/task.controller.js';
import Task from '../models/task.js';
import { validateTaskId, validateCrearTask } from '../middlewares/task.validation.js';
import { handleValidationErrors } from '../middlewares/express.error.js';

const router = Router();

router.get('/', obtenerTareas);
router.get('/:id', validateTaskId, handleValidationErrors, obtenerUnaTarea);
router.post('/', validateCrearTask, handleValidationErrors, añadirTarea);
router.put('/:id', editarTarea);
router.delete('/:id', eliminarTarea);

export default router;