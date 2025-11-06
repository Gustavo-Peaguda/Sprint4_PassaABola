import React, { useState } from "react";

export default function Encontros() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você pode adicionar lógica para enviar os dados para um backend ou API
    if (!name || !email || !phone || !birthDate) {
      alert("Preencha todos os campos para se inscrever!");
      return;
    }
    setSubmitted(true);
    setName("");
    setEmail("");
    setPhone("");
    setBirthDate("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4">
      {/* Header */}
      <header className="w-full max-w-5xl bg-gradient-to-r from-rose-200 via-rose-50 to-rose-200 rounded-3xl shadow-xl py-16 px-10 mb-16 flex flex-col items-center text-center">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-rose-700 mb-6">
          Inscrição para Encontros Semanais
        </h1>
      </header>

      {/* Formulário */}
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300">
        <h2 className="text-3xl lg:text-4xl font-extrabold text-rose-600 mb-8 border-b-2 border-rose-200 pb-3">
          Formulário de Inscrição
        </h2>

        {submitted ? (
          <p className="text-green-600 text-lg font-semibold">
            Inscrição realizada com sucesso! Aguarde a confirmação por email.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Nome Completo</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Telefone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Data de Nascimento</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
                required
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-rose-500 text-white px-10 py-3 rounded-2xl hover:bg-rose-600 font-semibold transition shadow-lg"
              >
                Inscrever-se
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
