import User from '../models/user.js';

export const crearUsuario = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (name.trim() === '' || name.length > 100) {
            return res.status(400).json({ message: 'El nombre no puede estar vacío y debe tener un máximo de 100 caracteres.' });
        }
        if (email.trim() === '' || email.length > 100) {
            return res.status(400).json({ message: 'El correo electrónico no puede estar vacío y debe tener un máximo de 100 caracteres.' });
        }
        if (password.trim() === '' || password.length > 100) {
            return res.status(400).json({ message: 'La contraseña no puede estar vacía y debe tener un máximo de 100 caracteres.' });
        }
        const nuevoUsuario = await User.create({ name, email, password });
        res.status(201).json(nuevoUsuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el usuario.' });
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

        if (name.trim() === '' || name.length > 100) {
            return res.status(400).json({ message: 'El nombre no puede estar vacío y debe tener un máximo de 100 caracteres.' });
        }
        if (email.trim() === '' || email.length > 100) {
            return res.status(400).json({ message: 'El correo electrónico no puede estar vacío y debe tener un máximo de 100 caracteres.' });
        }
        if (password.trim() === '' || password.length > 100) {
            return res.status(400).json({ message: 'La contraseña no puede estar vacía y debe tener un máximo de 100 caracteres.' });
        }

        await usuario.update({ name, email, password });
        res.json(usuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al editar el usuario.' });
    }
};
