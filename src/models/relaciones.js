import User from "./user.js";
import Task from "./task.js";

User.hasMany(Task, {
    foreignKey: "userId", as: "Tareas"
});

Task.belongsTo(User, {
    foreignKey: "userId", as: "Creador"
})

export { User, Task };