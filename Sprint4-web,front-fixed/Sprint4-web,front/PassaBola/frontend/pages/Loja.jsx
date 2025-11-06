
import React, { useEffect, useState, useRef } from "react";
import camisa from "../src/assets/camisa.webp"
import bola from "../src/assets/bola.webp"
import squeeze from "../src/assets/squeeze.png"

// Modificação Sprint 3: Loja convertida para consumir products.json, usar Grid e adicionar Modal / interatividade
export default function Loja() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const modalCloseRef = useRef(null);

  useEffect(() => {
    // Modificação Sprint 3: buscar products.json na pasta public
    fetch('http://localhost:4000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data.products || []))
      .catch(err => {
        console.error('Erro ao carregar products.json', err);
        // fallback para produtos locais
        setProducts([
          { id: 1, title: 'Camisa oficial', price: 'R$ 129,90', img: camisa, desc: 'Camisa oficial do Passa a Bola.' },
          { id: 2, title: 'Bola oficial', price: 'R$ 89,90', img: bola, desc: 'Bola de alta performance.' },
          { id: 3, title: 'Squeeze esportivo', price: 'R$ 59,90', img: squeeze, desc: 'Squeeze resistente e prático.' }
        ]);
      });
  }, []);

  function openModal(product) {
    setSelected(product);
    // Modificação Sprint 3: manipulação direta do DOM para focar botão fechar (exemplo solicitado)
    setTimeout(() => {
      const btn = document.querySelector('#modal-close-btn');
      if (btn) btn.focus();
    }, 50);
  }

  function closeModal() {
    setSelected(null);
  }

  function addToCart(product, quantity = 1) { // Modificação Sprint 3: adiciona item ao carrinho via API (agrega por productId)
    const payload = { productId: product.id, title: product.title, img: product.img, desc: product.desc, price: product.price, quantity }
    // Modificação Sprint 3: interação simples com localStorage para carrinho
    fetch('http://localhost:4000/api/cart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(r => r.json())
      .then(it => {
        // atualização localStorage como fallback/UX
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push(it);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(it.title + ' adicionado ao carrinho!');
      })
      .catch(err => {
        console.error('Erro ao adicionar ao carrinho via API', err);
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(product.title + ' adicionado ao carrinho (offline)!');
      });
  }

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      <header className="w-full max-w-5xl bg-gradient-to-r from-rose-100 to-rose-50 rounded-3xl shadow-xl py-12 px-8 mb-8 flex flex-col items-center text-center">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-rose-700 mb-3">
          Loja Futebol Feminino
        </h1>
        <p className="text-md text-rose-600">Encontre produtos exclusivos para o futebol feminino!</p>
      </header>

      {/* Modificação Sprint 3: Grid container para produtos */}
      <section className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(p => (
          <article key={p.id} className="bg-white rounded-2xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-300 flex flex-col">
            <div className="h-48 w-full mb-4 flex items-center justify-center overflow-hidden rounded-xl">
              <img src={p.img} alt={p.title} className="max-h-full object-contain" />
            </div>
            <h2 className="text-2xl font-extrabold text-rose-600 mb-2">{p.title}</h2>
            <p className="text-gray-700 mb-4 flex-1">{p.desc}</p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-xl font-semibold text-rose-600">{p.price}</span>
              <div className="flex items-center space-x-3">
                <button onClick={() => openModal(p)} className="px-4 py-2 border rounded-full text-sm hover:bg-rose-50">Detalhes</button>
                <button onClick={() => addToCart(p)} className="px-4 py-2 bg-rose-600 text-white rounded-full text-sm hover:bg-rose-700">Adicionar</button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Modal simples */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-xl w-full mx-4">
            <div className="flex justify-between items-start">
              <h3 className="text-2xl font-bold text-rose-700">{selected.title}</h3>
              <button id="modal-close-btn" ref={modalCloseRef} onClick={closeModal} className="ml-4 px-3 py-1 rounded-full border" aria-label="Fechar">X</button>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <img src={selected.img} alt={selected.title} className="max-h-48 object-contain mx-auto" />
              <div>
                <p className="text-gray-700 mb-4">{selected.desc}</p>
                <p className="text-lg font-semibold text-rose-600 mb-4">{selected.price}</p>
                <select id="size-select" className="mb-4 w-full p-2 rounded border" defaultValue="">
                  <option value="">Escolha o tamanho (opcional)</option>
                  <option>PP</option>
                  <option>P</option>
                  <option>M</option>
                  <option>G</option>
                  <option>GG</option>
                </select>
                <label className="block mb-3"><span className="text-sm font-medium text-gray-700">Quantidade</span><input id="quantity-input" type="number" min="1" defaultValue="1" className="mt-1 w-full p-2 border rounded" /></label>
                <div className="flex space-x-3">
                  <button onClick={() => { const q = Number(document.getElementById("quantity-input").value || 1); addToCart(selected, q); closeModal(); }} className="px-4 py-2 bg-rose-600 text-white rounded-full">Comprar</button>
                  <button onClick={closeModal} className="px-4 py-2 border rounded-full">Cancelar</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
