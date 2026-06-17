'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState<{ mensaje: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Petición HTTP al backend
    fetch('http://localhost:3001/api/prepa')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-900 text-white p-8">
      <h1 className="text-4xl font-bold text-blue-400 mb-8">Proyecto: Prepa</h1>
      
      <div className="p-6 bg-zinc-800 rounded-xl border border-zinc-700 shadow-lg w-full max-w-md text-center">
        <p className="text-zinc-400 mb-4">Respuesta desde el servidor Node.js:</p>
        
        {loading ? (
          <p className="text-yellow-400 animate-pulse font-mono">Cargando...</p>
        ) : data ? (
          <p className="text-green-400 font-mono text-lg">{data.mensaje}</p>
        ) : (
          <p className="text-red-400 font-mono">Error: No se pudo conectar al backend.</p>
        )}
      </div>
    </main>
  );
}