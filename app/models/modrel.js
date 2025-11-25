import sequelize from "../database/database.js";
import Employee from "./employee.js";
import Rank from "./rank.js";
import Project from "./project.js";
import "./employeeProject.js";

Employee.belongsTo(Rank)
Rank.hasMany(Employee)

Employee.belongsToMany(Project, { through: 'employee_project' });
Project.belongsToMany(Employee, { through: 'employee_project' });

sequelize.sync({
    alter: true
})

