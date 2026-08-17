import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";

const perfil = sequelize.define("perfil", {
    nombreDeUsuario: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
});

export default perfil;