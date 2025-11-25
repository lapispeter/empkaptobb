import Employee from '../models/employee.js'
import Project from '../models/project.js'
import Rank from '../models/rank.js'

const EmployeeController = {
  async index(req, res) {

    try {
      const emps = await Employee.findAll({
        attributes: ['id', 'name'],
        include: {
          model: Rank,
          attributes: ['name']
        }
      })
      res.status(200)
      res.json({
        success: true,
        data: emps
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }

  },
  async store(req, res) {
    try {
      const emp = await Employee.create(req.body)
      res.status(201)
      res.json({
        success: true,
        data: emp
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },
  async update(req, res) {
    try {
      const emp = await Employee.update(req.body, {
        where: {
          id: req.params.id
        }
      })
      res.status(200)
      res.json({        
        success: true,
        data: emp
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },
  async destroy(req, res) {
    try {
      const emp = await Employee.destroy({
        where: {
          id: req.params.id
        }
      })
      res.status(200)
      res.json({
        success: true,
        data: emp
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },

  async addProject(req, res) {
        const employee = await Employee.findByPk(req.params.empId);
        const project = await Project.findByPk(req.params.projId);
        const empProj = await employee.addProject(project,{ through: {active:true } });
        res.json(empProj);
    }
}

export default EmployeeController