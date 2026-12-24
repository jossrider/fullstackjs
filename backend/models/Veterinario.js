import mongoose from 'mongoose'
import generarId from '../helpers/generarId.js'

const veterinarioSchema = mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  telefono: { type: String, default: null, trim: true },
  web: { type: String, default: null },
  token: { type: String, default: generarId },
  confirmado: { type: Boolean },
})

const Veterinario = mongoose.model('Veterinario', veterinarioSchema)

export default Veterinario
