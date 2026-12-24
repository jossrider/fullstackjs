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

export { registrar, perfil, confirmar }
