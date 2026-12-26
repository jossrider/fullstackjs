import generarJWT from '../helpers/generarJWT.js'
import Veterinario from '../models/Veterinario.js'

const registrar = async (req, res) => {
  const { nombre, email, password } = req.body

  // verificar usuario duplicado
  const existeUsuario = await Veterinario.findOne({ email })

  if (existeUsuario) {
    const error = new Error('El email ya esta registrado!!')

    return res.status(400).json({ msg: error.message })
  }

  try {
    // guardar un nuevo usuario
    const veterinario = new Veterinario(req.body)
    const veterinarioGuardado = await veterinario.save()

    res.json(veterinarioGuardado)
  } catch (error) {
    console.log(error)
  }
}

const perfil = (req, res) => {
  res.json({ msg: 'Mostrando Perfil' })
}

const confirmar = async (req, res) => {
  const { token } = req.params
  const usuarioConfirmar = await Veterinario.findOne({ token })

  if (!usuarioConfirmar) {
    const error = new Error('Usuario no encontrado!!')
    return res.status(404).json({ msg: error.message })
  }

  try {
    usuarioConfirmar.confirmado = true
    usuarioConfirmar.token = null
    await usuarioConfirmar.save()
    res.json({ msg: 'Cuenta confirmada!!..' })
  } catch (error) {
    console.log(error)
  }
}

const autenticar = async (req, res) => {
  const { email, password } = req.body

  // comprobar si el usuario existe
  const usuario = await Veterinario.findOne({ email })

  if (!usuario) {
    const error = new Error('El usuario no existe!')
    return res.status(404).json({ msg: error.message })
  }

  // comprobar si el usuario esta confirmado o no
  if (!usuario.confirmado) {
    const error = new Error('Tu cuenta no esta confirmada')
    return res.status(403).json({ msg: error.message })
  }

  // comprobar password
  if (await usuario.comprobarPassword(password)) {
    // autenticar
    return res.json({ token: generarJWT(usuario.id) })
  } else {
    const error = new Error('Password Incorrecto!!')
    return res.status(403).json({ msg: error.message })
  }
}

export { registrar, perfil, confirmar, autenticar }
