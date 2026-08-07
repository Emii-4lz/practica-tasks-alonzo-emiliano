import { Router } from 'express';
import {
    obtenerUsuarios,
    obtenerUnUsuario,
    crearUsuario,
    editarUsuario,
    eliminarUsuario
} from '../controllers/user.controller.js';
import User from '../models/user.js';

const router = Router();

router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUnUsuario);
router.post('/', crearUsuario);
router.put('/:id', editarUsuario);
router.delete('/:id', eliminarUsuario);

export default router;