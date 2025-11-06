
import React, { useEffect, useState } from "react";

// Modificação Sprint 3: Adicionado formulário interativo, dropdown e consumo de contacts.json
export default function Contato() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', subject: 'Geral', message: '' });

  useEffect(() => {
    fetch('http://localhost:4000/api/contacts')
      .then(res => res.json())
      .then(data => setContacts(data.contacts || []))
      .catch(err => {
        console.error('Erro ao carregar contacts.json', err);
      });
  }, []);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Modificação Sprint 3: salvar no localStorage (simula envio)
    const saved = JSON.parse(localStorage.getItem('submissions') || '[]');
    saved.push({ ...form, date: new Date().toISOString() });
    localStorage.setItem('submissions', JSON.stringify(saved));
    alert('Mensagem enviada (simulada). Obrigado!');
    setForm({ name: '', email: '', subject: 'Geral', message: '' });
    // Modificação Sprint 3: foco no campo nome via manipulação DOM
    setTimeout(() => {
      const el = document.getElementById('contact-name');
      if (el) el.focus();
    }, 50);
  }

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      <header className="w-full max-w-5xl bg-gradient-to-r from-rose-100 to-rose-50 rounded-3xl shadow-xl py-12 px-8 mb-8 flex flex-col items-center text-center">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-rose-700 mb-3">Contato</h1>
        <p className="text-gray-700 text-lg max-w-3xl leading-relaxed">Entre em contato com a equipe. Use o formulário abaixo para enviar uma mensagem.</p>
      </header>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8">
          <label className="block mb-3">
            <span className="text-sm font-medium text-gray-700">Nome</span>
            <input id="contact-name" name="name" value={form.name} onChange={handleChange} required className="mt-1 w-full p-2 border rounded" />
          </label>
          <label className="block mb-3">
            <span className="text-sm font-medium text-gray-700">Email</span>
            <input name="email" value={form.email} onChange={handleChange} type="email" required className="mt-1 w-full p-2 border rounded" />
          </label>
          <label className="block mb-3">
            <span className="text-sm font-medium text-gray-700">Assunto</span>
            <select name="subject" value={form.subject} onChange={handleChange} className="mt-1 w-full p-2 border rounded">
              <option>Geral</option>
              <option>Parcerias</option>
              <option>Suporte</option>
              <option>Imprensa</option>
            </select>
          </label>
          <label className="block mb-3">
            <span className="text-sm font-medium text-gray-700">Mensagem</span>
            <textarea name="message" value={form.message} onChange={handleChange} rows="5" className="mt-1 w-full p-2 border rounded"></textarea>
          </label>
          <div className="flex items-center space-x-3">
            <button type="submit" className="px-4 py-2 bg-rose-600 text-white rounded-full">Enviar</button>
            <button type="button" onClick={() => { setForm({ name:'', email:'', subject:'Geral', message:'' }); }} className="px-4 py-2 border rounded-full">Limpar</button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-2xl font-bold text-rose-700 mb-3">Informações</h2>
            <p className="text-gray-700">Av. Futebol, 123 - Limão, SP</p>
            <p className="text-gray-700">Telefone: (11) 99999-9999</p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <h2 className="text-2xl font-bold text-rose-700 mb-3">Contatos disponíveis (contacts.json)</h2>
            <ul className="space-y-2">
              {contacts.map((c, idx) => (
                <li key={idx} className="border rounded p-2 flex justify-between items-center">
                  <div>
                    <strong>{c.name}</strong><br />
                    <span>{c.role} - {c.email}</span>
                  </div>
                  <div className="space-x-2">
                    <button onClick={async () => {
                      if (!confirm(`Remover contato ${c.name}?`)) return;
                      await fetch(`http://localhost:4000/api/contacts/${c.id}`, { method: 'DELETE' });
                      setContacts(prev => prev.filter(x => x.id !== c.id));
                    }} className="px-3 py-1 border rounded">Remover</button>
                    <button onClick={async () => {
                      const newName = prompt('Novo nome', c.name);
                      if (!newName) return;
                      const newRole = prompt('Novo cargo', c.role || '');
                      const newEmail = prompt('Novo email', c.email || '');
                      const payload = { name: newName, role: newRole, email: newEmail };
                      const res = await fetch(`http://localhost:4000/api/contacts/${c.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
                      const updated = await res.json();
                      setContacts(prev => prev.map(p => p.id === updated.id ? updated : p));
                    }} className="px-3 py-1 border rounded">Editar</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <button onClick={async () => {
                const name = prompt('Nome do contato');
                const role = prompt('Cargo');
                const email = prompt('Email');
                if (!name || !email) return alert('Nome e email são obrigatórios');
                const res = await fetch('http://localhost:4000/api/contacts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, role, email }) });
                const created = await res.json();
                setContacts(prev => [...prev, created]);
              }} className="px-4 py-2 bg-rose-600 text-white rounded-full">Adicionar Contato (API)</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
