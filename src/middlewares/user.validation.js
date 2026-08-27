import { body, param } from 'express-validator';
import { User } from '../models/relaciones.js';

// Validar ID de parámetro
export const validateUserId = [
    param('id')
        .isInt({ min: 1 }).withMessage("El ID debe ser un número entero")
        .custom(async (id) => {
            const user = await User.findByPk(id);
            if (!user) {
                throw new Error("El usuario no existe");
            }
        })
];

export const validateAñadirUsuario = [
    body('name')
        .trim()
        .notEmpty().withMessage("El nombre es obligatorio")
        .isLength({ max: 100 }).withMessage("El nombre no debe ser mayor de 100 caracteres"),

    body('email')
        .trim()
        .notEmpty().withMessage("El email es obligatorio")
        .isEmail().withMessage("Debe ingresar un gmail válido")
        .isLength({ max: 100 }).withMessage("El gmail no debe ser mayor de 100 caracteres")
        .custom(async (email) => {
            const existeUser = await User.findOne({ where: { email } });
            if (existeUser) {
                throw new Error("Este gmail ya se encuentra registrado");
            }
        }),

    body('password')
        .trim()
        .notEmpty().withMessage("La contraseña es obligatoria")
        .isLength({ min: 6, max: 100 }).withMessage("La contraseña debe tener entre 6 y 100 caracteres")
        // VALIDACIÓN PROPIA: No permitir contraseñas débiles/inseguras comunes
        .custom((value) => {
            if (value.toLowerCase().includes("123456") || value.toLowerCase() === 'password') {
                throw new Error("La contraseña es demasiado sencilla e insegura");
            }
            return true;
        })
];