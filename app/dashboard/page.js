// Página /dashboard
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie'; // Para borrar la cookie al salir

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Leemos los datos del usuario guardados en el login
    const userInfoString = localStorage.getItem('user_info');
    
    if (userInfoString) {
      setUser(JSON.parse(userInfoString));
    } else {
      // Si no hay datos, no debería estar aquí. Lo mandamos al login.
      router.push('/login');
    }
  }, [router]); // El 'router' se incluye en el array de dependencias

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
      {/* solamente muestra Bienvenido <usuario> y el tipo de usuario. */}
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