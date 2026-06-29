const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/taller_tokens')
  .then(() => console.log('Conectado exitosamente a MongoDB!'))
  .catch(err => console.error('Error al conectar a MongoDB:', err));

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  token: String
});

const User = mongoose.model('User', UserSchema);

const secretKey = 'clave_secreta_taller';

app.post('/api/register', async (req, res) => {
  try {
    const { username, email } = req.body;
    const token = jwt.sign({ username, email }, secretKey, { expiresIn: '1h' });

    const newUser = new User({ username, email, token });
    await newUser.save();

    res.status(201).json({ message: 'Usuario guardado', token });
  } catch (error) {
    res.status(500).json({ error: 'Error interno en el servidor' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: 'Usuario actualizado con éxito', updatedUser });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Usuario eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
});

// Encender Servidor
app.listen(5000, () => {
  console.log('Servidor backend corriendo en http://localhost:5000');
});