import React, { useState } from "react";

export default function CadastroJogadora() {
  const [primaryPosition, setPrimaryPosition] = useState("");
  const [secondaryPosition, setSecondaryPosition] = useState("");

  // estados para os outros campos
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [cpf, setCpf] = useState("");
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");

  // estado da mensagem de sucesso
  const [mensagem, setMensagem] = useState("");

  const positions = [
    "Goleira",
    "Ala Direita",
    "Ala Esquerda",
    "Fixa/Zagueira",
    "Atacante",
    "Volante",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulário enviado!");

    // aqui você poderia enviar para API

    // exibir mensagem
    setMensagem("Jogadora cadastrada com sucesso");

    // limpar os campos
    setNome("");
    setEmail("");
    setTelefone("");
    setDataNascimento("");
    setCpf("");
    setAltura("");
    setPeso("");
    setPrimaryPosition("");
    setSecondaryPosition("");
  };

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-3xl w-full">
        <h2 className="text-3xl font-bold text-rose-600 mb-8 text-center">
          Cadastro de Jogadora
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nome Completo */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Nome Completo
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Digite seu nome completo"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* Telefone */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Telefone
            </label>
            <input
              type="tel"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="Digite seu telefone"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* Data de Nascimento */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Data de Nascimento
            </label>
            <input
              type="date"
              value={dataNascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* CPF */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">CPF</label>
            <input
              type="text"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              placeholder="Digite seu CPF"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* Altura */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Altura (cm)
            </label>
            <input
              type="number"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              placeholder="Ex: 170"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* Peso */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Peso (kg)
            </label>
            <input
              type="number"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              placeholder="Ex: 65"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400"
              required
            />
          </div>

          {/* Posição Primária */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Posição Primária
            </label>
            <div className="flex flex-wrap gap-4">
              {positions.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setPrimaryPosition(pos)}
                  className={`px-4 py-2 rounded-full border-2 font-medium transition ${
                    primaryPosition === pos
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-rose-400"
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          {/* Posição Secundária */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Posição Secundária
            </label>
            <div className="flex flex-wrap gap-4">
              {positions.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setSecondaryPosition(pos)}
                  className={`px-4 py-2 rounded-full border-2 font-medium transition ${
                    secondaryPosition === pos
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-rose-400"
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          {/* Botão enviar */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-rose-500 text-white px-8 py-3 rounded-xl hover:bg-rose-600 font-medium transition"
            >
              Cadastrar
            </button>
          </div>
        </form>

        {/* Mensagem de sucesso */}
        {mensagem && (
          <p className="text-green-600 text-center font-medium mt-6">
            {mensagem}
          </p>
        )}
      </div>
    </div>
  );
}
