import { Task, Clasificacion } from "../models/relaciones.js"

export const añadirClasificacion = async (req, res) => {
    try {
        const { tipo, fechaLimite } = req.body;
        if(!tipo || typeof tipo !== "string" || tipo.trim() === "" || tipo.trim().length > 100) {
            return res.status(400).json({message: "El tipo es obligatorio y no puede ser mayor a 100 caracteres."})
        }
        //if(!fechaLimite) || fechaLimite ???
        const nuevaClasif = await Clasificacion.create({
            tipo: tipo.trim(),
            fechaLimite
        });
        return res.status(201).json(añadirClasificacion)
    } catch(error) {
        return res.status(500).json({ message: "No se ha podido crear la clasificacion."})
    }
}

export const obtenerClasificaciones = async (req, res) => {
  try {
    const clasificaciones = await Clasificacion.findAll({
      attributes: ['id', 'tipo'],
      include: [{
        model: Task,
        as: 'tasks',
        attributes: ['id', 'title', 'isComplete']
      }]
    });
    return res.json(clasificaciones);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al obtener las clasificaciones.' });
  }
};