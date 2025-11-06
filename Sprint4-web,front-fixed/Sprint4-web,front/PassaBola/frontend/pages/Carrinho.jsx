import React, { useEffect, useState } from 'react';

// Modificação Sprint 3: Página de Carrinho para visualizar/remover itens do carrinho via API
export default function Carrinho() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/cart')
      .then(r => r.json())
      .then(data => setItems(data.cart || []))
      .catch(err => {
        console.error('Erro ao carregar carrinho', err);
        // fallback para localStorage
        const local = JSON.parse(localStorage.getItem('cart') || '[]');
        setItems(local);
      });
  }, []);

  async function removeItem(id, removeAll=false) {
    const url = removeAll ? `http://localhost:4000/api/cart/${id}?all=true` : `http://localhost:4000/api/cart/${id}`;
    await fetch(url, { method: 'DELETE' });
    // refetch cart
    const res = await fetch('http://localhost:4000/api/cart');
    const data = await res.json();
    setItems(data.cart || []);
    // atualizar localStorage
    localStorage.setItem('cart', JSON.stringify(data.cart || []));
  }

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-rose-700 mb-6">Carrinho</h1>
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-6 text-center">Seu carrinho está vazio.</div>
        ) : (
          <div className="space-y-4">
            {items.map(it => (
              <div key={it.id} className="bg-white rounded-2xl shadow p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img src={it.img} alt={it.title} className="w-24 h-24 object-contain" />
                  <div>
                    <h2 className="text-xl font-semibold text-rose-600">{it.title}</h2>
                    <p className="text-gray-700">{it.desc}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-bold text-rose-600">{it.price} x {it.quantity || 1}</span>
                  <div className="mt-2 flex space-x-2">
                    <button onClick={() => removeItem(it.id)} className="px-3 py-1 border rounded">Remover 1</button>
                    <button onClick={() => removeItem(it.id, true)} className="px-3 py-1 border rounded">Remover todos</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
