import express from 'express'
import dotenv from 'dotenv'
import conectarDB from './config/db.js'

const app = express()

dotenv.config()

conectarDB()

app.use('/', (req, res) => {
  res.send('Hola Mundoo!! Comenzamos con el desarrollo de un sistema full stack')
})

const PORT = process.env.port || 4000 

app.listen(4000, () => {
  console.log(`Servidor funcionando en el puerto: ${PORT}`)
})
