import { Task, User } from '../models/relaciones.js';

export const crearUsuario = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || typeof name !== 'string' || name.trim() === '' || name.length > 100) {
            return res.status(400).json({ message: 'El nombre no puede estar vacío y debe tener un máximo de 100 caracteres.' });
        }
        if (!email || typeof email !== 'string' || email.trim() === '' || email.length > 100) {
            return res.status(400).json({ message: 'El correo electrónico no puede estar vacío y debe tener un máximo de 100 caracteres.' });
        }
        if (!password || typeof password !== 'string' || password.trim() === '' || password.length > 100) {
            return res.status(400).json({ message: 'La contraseña no puede estar vacía y debe tener un máximo de 100 caracteres.' });
        }
        const usuarioExistente = await User.findOne({ where: { email } });
        if (usuarioExistente) {
            return res.status(400).json({ message: 'El correo electrónico ya está registrado.' });
        }
        const nuevoUsuario = await User.create({
            name: name.trim(),
            email: email.trim(),
            password
        });
        return res.status(201).json(nuevoUsuario);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al crear el usuario.' });
    }
};

export const editarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password } = req.body;
        const usuario = await User.findByPk(id);
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }
        if (name !== undefined) {
            if (typeof name !== 'string' || name.trim() === '' || name.length > 100) {
                return res.status(400).json({ message: 'El nombre no puede estar vacío y debe tener un máximo de 100 caracteres.' });
            }
        }
        if (email !== undefined) {
            if (typeof email !== 'string' || email.trim() === '' || email.length > 100) {
                return res.status(400).json({ message: 'El correo electrónico no puede estar vacío y debe tener un máximo de 100 caracteres.' });
            }
            if (email !== usuario.email) {
                const usuarioExistente = await User.findOne({ where: { email } });
                if (usuarioExistente) {
                    return res.status(400).json({ message: 'El correo electrónico ya pertenece a otro usuario.' });
                }
            }
        }
        if (password !== undefined) {
            if (typeof password !== 'string' || password.trim() === '' || password.length > 100) {
                return res.status(400).json({ message: 'La contraseña no puede estar vacía y debe tener un máximo de 100 caracteres.' });
            }
        }
        await usuario.update({
            name: name ? name.trim() : usuario.name,
            email: email ? email.trim() : usuario.email,
            password: password || usuario.password
        });
        return res.json(usuario);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al editar el usuario.' });
    }
};

export const eliminarUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await User.findByPk(id);
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }
        await usuario.destroy();
        return res.json({ message: 'El usuario ha sido eliminado.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al eliminar el usuario.' });
    }
};

export const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await User.findAll({
            include: [{
                model: Task,
                attributes: ["id", "title", "description", "isComplete"]
            }]
        });
        return res.json(usuarios);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'No se pudieron obtener los usuarios.' });
    }
};

export const obtenerUnUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await User.findByPk(id, {
            include: [{
                model: Task,
                attributes: ["id", "title", "description", "isComplete"]
            }]
        });
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }
        return res.json(usuario);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al obtener el usuario.' });
    }
};