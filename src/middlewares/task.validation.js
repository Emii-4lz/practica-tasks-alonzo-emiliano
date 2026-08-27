import { body, param } from 'express-validator';
import { Task, User } from '../models/relaciones.js';

export const validateTaskId = [
    param('id')
        .isInt({ min: 1 }).withMessage("El ID debe ser un numero entero")
        .custom(async (id) => {
            const task = await Task.findByPk(id);
            if (!task) {
                throw new Error("La tarea no existe");
            }
        })
];

export const validateCrearTask = [
    body('title')
        .trim()
        .notEmpty().withMessage("El título es obligatorio")
        .isLength({ max: 100 }).withMessage("El título no puede superar los 100 caracteres")
        .custom(async (title) => {
            const existeTask = await Task.findOne({ where: { title } });
            if (existeTask) {
                throw new Error("Ya existe una tarea con este título");
            }
        }),

    body('description')
        .trim()
        .notEmpty().withMessage("La descripción es obligatoria")
        .isLength({ max: 100 }).withMessage("La descripción no puede superar los 100 caracteres"),

    body('isComplete')
        .optional()
        .isBoolean().withMessage('isComplete debe ser un valor booleano (true/false)'),

    body('userId')
        .notEmpty().withMessage("El userId es obligatorio")
        .isInt({ min: 1 }).withMessage("El userId debe ser un entero positivo")
        .custom(async (userId) => {
            const user = await User.findByPk(userId);
            if (!user) {
                throw new Error("El creador de esta tarea no existe");
            }
        })
];