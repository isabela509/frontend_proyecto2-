'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie'; 

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {

    const userInfoString = localStorage.getItem('user_info');
    
    if (userInfoString) {
      setUser(JSON.parse(userInfoString));
    } else {

      router.push('/login');
    }
  }, [router]); 

  const handleLogout = () => {
    // Borramos la cookie de sesión
    Cookies.remove('session', { path: '/' });
    // Borramos los datos del usuario
    localStorage.removeItem('user_info');
    // Lo mandamos al login
    router.push('/login');
  };

  if (!user) {
    return <p>Cargando...</p>;
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '500px', margin: 'auto' }}>
      <h1>Dashboard</h1>

      <h2>Bienvenido, {user.name}</h2>
      <p>Tipo de usuario: {user.tipo}</p>
      
      <button 
        onClick={handleLogout} 
        style={{ padding: '10px 15px', marginTop: '2rem', backgroundColor: '#d9534f' }}
      >
        Cerrar Sesión
      </button>
    </main>
  );
}