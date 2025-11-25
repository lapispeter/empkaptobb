import express from 'express'
import router from './routes/api.js'
import morgan from 'morgan'
import sequelize from './database/database.js'
import dotenvFlow from 'dotenv-flow'
import"./models/modrel.js"

dotenvFlow.config()



const app = express()
const PORT = process.env.APP_PORT || 8000

app.use(morgan('tiny'))
app.use(express.json())

app.use('/api', router)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
