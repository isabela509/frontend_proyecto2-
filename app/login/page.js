'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie'; 

export default function LoginPage() {
  const [user, setUser] = useState(''); 
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Iniciando sesión...');

    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          user: user, 
          password: password, 
        }),
      });

      const data = await response.json();


      if (response.ok) {
        setMessage('¡Login exitoso! Redirigiendo...');
        

        Cookies.set('session', data.token, { expires: 1/24, path: '/' }); // Expira en 1 hora


        localStorage.setItem('user_info', JSON.stringify(data.user));


        router.push('/dashboard');
        
      } else {

        setMessage(`Error: ${data.error || 'Usuario o contraseña inválidos.'}`);
      }
    } catch (error) {
      console.error('Error de red:', error);
      setMessage('Error de conexión. ¿El servidor de Laravel está corriendo?');
    }
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email">Email (Usuario):</label>
          <input
            type="email"
            id="email"
            value={user}
            onChange={(e) => setUser(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px', color: '#000' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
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
          Entrar
        </button>
      </form>
      {message && <p style={{ marginTop: '1rem' }}>{message}</p>}
    </main>
  );
}