// Componente para crear un usuario
'use client'; // Necesario para usar hooks (useState, useRouter)

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Para redirigir al usuario

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); // Usaremos 'email' como el 'usuario'
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter(); // Hook para la redirección

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que el formulario recargue la página
    setMessage('Creando usuario...');

    try {
      // Manda un request al backend en laravel
      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          email: email, // El backend espera 'email'
          password: password, // El backend espera 'password'
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('¡Usuario creado con éxito! Redirigiendo al login...');
        // Redirigimos al login después de 2 segundos
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      } else {
        // Muestra errores de validación (ej: email ya existe)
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