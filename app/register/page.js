
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation'; 

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Creando usuario...');

    try {

      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('¡Usuario creado con éxito! Redirigiendo al login...');

        setTimeout(() => {
          router.push('/login');
        }, 2000);
      } else {

        setMessage(`Error: ${data.message || 'No se pudo crear el usuario.'}`);
      }
    } catch (error) {
      console.error('Error de red:', error);
      setMessage('Error de conexión. ¿El servidor de Laravel está corriendo?');
    }
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
      <h1>Crear Usuario</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="name">Nombre:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', color: '#000' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          {/* campo de usuario (usamos email) */}
          <label htmlFor="email">Email (será tu usuario):</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', color: '#000' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          {/* campo de contraseña */}
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', color: '#000' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px' }}>
          Crear cuenta
        </button>
      </form>
      {message && <p style={{ marginTop: '1rem' }}>{message}</p>}
    </main>
  );
}