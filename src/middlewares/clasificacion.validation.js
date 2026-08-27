import { body } from 'express-validator';
import { Clasificacion } from '../models/relaciones.js';

export const validateCrearClasificacion = [
    body('tipo')
        .trim()
        .notEmpty().withMessage("El tipo de la calificacion es obligatorio")
        .isLength({ max: 100 }).withMessage("El tipo no puede superar los 100 caracteres")
        .custom(async (tipo) => {
            const exists = await Clasificacion.findOne({ where: { tipo } });
            if (exists) {
                throw new Error("Ya existe un tipo con ese nombre");
            }
        })
];