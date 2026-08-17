import { Perfil, User } from "../models/relaciones.js"

export const crearPerfil = async (req, res) => {
  try {
    const { nombreDeUsuario, userId } = req.body;
    if (!userId) {
      return res.status(400).json({ message: 'No se obtuvo el ID del usuario.' });
    }
    const usuarioExiste = await User.findByPk(userId);
    if (!usuarioExiste) {
      return res.status(404).json({ message: 'El usuario no existe.' });
    }
    const perfilExistente = await UserProfile.findOne({ where: { userId } });
    if (perfilExistente) {
      return res.status(400).json({ message: 'El usuario ya tiene un perfil.' });
    }
    const nuevoPerfil = await Perfil.create({
        nombreDeUsuario,
        userId
    });
    return res.status(201).json(nuevoPerfil);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al crear el perfil.' });
  }
};

export const obtenerPerfiles = async (req, res) => {
  try {
    const perfiles = await Perfil.findAll({
      attributes: [ "nombreDeUsuario" ],
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'name', 'email'] // Evita exponer la contraseña
      }]
    });

    return res.json(perfiles);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al obtener los perfiles.' });
  }
};