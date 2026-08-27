import { Router } from 'express';
import {
    obtenerUsuarios,
    obtenerUnUsuario,
    crearUsuario,
    editarUsuario,
    eliminarUsuario
} from '../controllers/user.controller.js';
import User from '../models/user.js';
import { validateUserId, validateAñadirUsuario } from '../middlewares/user.validation.js';
import { handleValidationErrors } from '../middlewares/express.error.js';

const router = Router();

router.get('/', obtenerUsuarios);
router.get('/:id', validateUserId, handleValidationErrors, obtenerUnUsuario);
router.post('/', validateAñadirUsuario, handleValidationErrors, crearUsuario);
router.put('/:id', editarUsuario);
router.delete('/:id', eliminarUsuario);

export default router;