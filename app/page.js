import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Desafío 2: Frontend</h1>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <Link href="/register" style={{ padding: '10px', border: '1px solid white' }}>
          Ir a Registro
        </Link>
        <Link href="/login" style={{ padding: '10px', border: '1px solid white' }}>
          Ir a Login
        </Link>
      </div>
    </main>
  );
}