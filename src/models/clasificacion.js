import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";

const clasificacion = sequelize.define("Clasificacion", {
    tipo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    fechaLimite: {
        type: DataTypes.DATE,
        allowNull: false
    }
});

export default clasificacion;