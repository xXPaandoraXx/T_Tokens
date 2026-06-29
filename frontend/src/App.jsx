import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({ username: '', email: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('====================================');
        console.log('¡TOKEN RECIBIDO DESDE EL BACKEND!', data.token);
        console.log('====================================');
        setMessage('¡Usuario registrado con éxito! Token generado en consola.');
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (error) {
      setMessage('Error al conectar con el backend. ¿Está encendido en el puerto 5000?');
    }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>Registro Taller</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" name="username" placeholder="Usuario" onChange={handleChange} required style={{ padding: '8px' }} />
        <input type="email" name="email" placeholder="Correo" onChange={handleChange} required style={{ padding: '8px' }} />
        <button type="submit" style={{ padding: '10px', background: '#007BFF', color: 'white', border: 'none', cursor: 'pointer' }}>Enviar y Generar Token</button>
      </form>
      {message && <p style={{ marginTop: '15px', color: 'green', fontWeight: 'bold', textAlign: 'center' }}>{message}</p>}
    </div>
  );
}

export default App;