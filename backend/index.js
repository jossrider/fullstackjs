import express from 'express'
import dotenv from 'dotenv'
import conectarDB from './config/db.js'
import veterinarioRoutes from './routes/veterinarioRoutes.js'

const app = express()

dotenv.config()

conectarDB()

app.use('/api/veterinarios', veterinarioRoutes)

const PORT = process.env.port || 4000

app.listen(4000, () => {
  console.log(`Servidor funcionando en el puerto: ${PORT}`)
})
