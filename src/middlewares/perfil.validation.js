import { body } from 'express-validator';
import { Perfil, User } from '../models/relaciones.js';

export const validateCrearPerfil = [
    body('userId')
        .notEmpty().withMessage("El userId es obligatorio")
        .isInt({ min: 1 }).withMessage("El userId debe ser un entero positivo")
        .custom(async (userId) => {
            const user = await User.findByPk(userId);
            if (!user) {
                throw new Error("El usuario no existe");
            }
            const existePerfil = await Perfil.findOne({ where: { userId } });
            if (existePerfil) {
                throw new Error("Este usuario ya posee un perfil");
            }
        }),
];