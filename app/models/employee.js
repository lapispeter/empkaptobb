import sequelize from '../database/database.js'
import { DataTypes } from 'sequelize'
import Rank from './rank.js'

const Employee = sequelize.define('employee', {
  name: { type: DataTypes.STRING },
  city: { type: DataTypes.STRING },
  salary: { type: DataTypes.DECIMAL(8, 2) }
  
})



export default Employee
