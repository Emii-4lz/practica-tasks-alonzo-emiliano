import { Task, User } from '../models/relaciones.js';

export const añadirTarea = async (req, res) => {
  try {
    const { title, description, isComplete, userId } = req.body;
    if (!title || typeof title !== 'string' || title.trim() === '' || title.length > 100) {
      return res.status(400).json({ 
        message: 'La tarea debe tener un título válido y no superior a 100 caracteres.' 
      });
    }
    if (!description || typeof description !== 'string' || description.trim() === '' || description.length > 100) {
      return res.status(400).json({ 
        message: 'La tarea debe tener una descripción válida y no superior a 100 caracteres.' 
      });
    }
    if (isComplete !== undefined && typeof isComplete !== 'boolean') {
      return res.status(400).json({ message: 'El valor de isComplete debe ser un booleano (true/false).' });
    }
    if (!userId) {
      return res.status(400).json({ message: 'Se necesita el ID del creador.' });
    }
    const usuarioExiste = await User.findByPk(userId);
    if (!usuarioExiste) {
      return res.status(404).json({ message: 'El creador no existe.' });
    }
    const tareaExiste = await Task.findOne({ where: { title } });
    if (tareaExiste) {
      return res.status(400).json({ message: 'Ya existe una tarea con este título.' });
    }
    const nuevaTarea = await Task.create({
      title: title.trim(),
      description: description.trim(),
      isComplete: isComplete ?? false,
      userId
    });
    return res.status(201).json(nuevaTarea);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al crear la tarea.' });
  }
};

export const editarTarea = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, isComplete } = req.body;
    const tarea = await Task.findByPk(id);
    if (!tarea) {
      return res.status(404).json({ message: 'Tarea no encontrada.' });
    }
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '' || title.length > 100) {
        return res.status(400).json({ message: 'El título no puede estar vacío y debe tener un máximo de 100 caracteres.' });
      }
      if (title !== tarea.title) {
        const tareaExistente = await Task.findOne({ where: { title } });
        if (tareaExistente) {
          return res.status(400).json({ message: 'Ya existe otra tarea con este título.' });
        }
      }
    }
    if (description !== undefined) {
      if (typeof description !== 'string' || description.trim() === '' || description.length > 100) {
        return res.status(400).json({ message: 'La descripción no puede estar vacía y debe tener un máximo de 100 caracteres.' });
      }
    }
    if (isComplete !== undefined && typeof isComplete !== 'boolean') {
      return res.status(400).json({ message: 'El valor de isComplete debe ser un booleano (true/false).' });
    }
    await tarea.update({
      title: title ? title.trim() : tarea.title,
      description: description ? description.trim() : tarea.description,
      isComplete: isComplete !== undefined ? isComplete : tarea.isComplete
    });
    return res.json(tarea);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al editar la tarea.' });
  }
};

export const eliminarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const tarea = await Task.findByPk(id);
        if (!tarea) {
            return res.status(404).json({ message: 'Tarea no encontrada.' });
        }
        await tarea.destroy();
        return res.json({ message: 'La tarea ha sido eliminada.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al eliminar la tarea.' });
    }
};

export const obtenerTareas = async (req, res) => {
    try {
        const tareas = await Task.findAll({
            include: {
              model: User,
              attributes: ["id", "name", "email"]
            }
        });
        return res.json(tareas);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'No se pudo obtener las tareas.' });
    }
};

export const obtenerUnaTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const tarea = await Task.findByPk({
            include: {
              model: User,
              attributes: ["id", "name", "email"]
            }
        });
        if (!tarea) {
            return res.status(404).json({ message: 'Tarea no encontrada.' });
        }
        return res.json(tarea);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al obtener la tarea.' });
    }
};