import Task from '../models/task.js';

export const añadirTarea = async (req, res) => {
  try {
    const { title, description, isComplete } = req.body;
    if (title.trim() === '' || title.length > 100) {
        return res.status(400).json({ message: 'La tarea debe tener un titulo no superior a 100 caracteres.' });
    }
    if (description.trim() === '' || description.length > 100) {
        return res.status(400).json({ message: 'La tarea debe tener una descripción no superior a 100 caracteres.' });
    }
    if (typeof isComplete !== 'boolean') {
        return res.status(400).json({ message: 'El valor debe ser un booleano.' });
    }
    const nuevaTarea = await Task.create({ title, description, isComplete });
    res.status(201).json(nuevaTarea);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear la tarea.' });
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

    if (title.trim() === '' || title.length > 100) {
      return res.status(400).json({ message: 'La tarea debe tener un titulo no superior a 100 caracteres.' });
    }
    if (description.trim() === '' || description.length > 100) {
      return res.status(400).json({ message: 'La tarea debe tener una descripción no superior a 100 caracteres.' });
    }
    if (typeof isComplete !== 'boolean') {
      return res.status(400).json({ message: 'El valor debe ser un booleano.' });
    }

    await tarea.update({ title, description, isComplete });
    res.json(tarea);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al editar la tarea.' });
  }
};
