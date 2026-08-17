import User from "./user.js";
import Task from "./task.js";
import Perfil from "./perfil.js";
import Clasificacion from "./clasificacion.js";

User.hasMany(Task, {
    foreignKey: "userId", as: "tareas"
});

Task.belongsTo(User, {
    foreignKey: "userId", as: "creador"
})

User.hasOne(Perfil, {
    foreignKey: "userId", as: "perfil"
});
Perfil.belongsTo(User, {
    foreignKey: "userId", as: "usuario"
});


Task.belongsToMany(Clasificacion, {
    through: "TareasClasificacion", foreignKey: "taskId", as: "clasificacion"
});
Clasificacion.belongsToMany(Task, {
    through: "TareasClasificacion", foreignKey: "clasificacionId", as: "tareas"
})

export { User, Task, Perfil, Clasificacion };