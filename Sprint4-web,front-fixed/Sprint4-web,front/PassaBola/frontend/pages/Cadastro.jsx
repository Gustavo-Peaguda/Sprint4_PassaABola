// src/pages/Cadastro.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register as apiRegister } from "../src/auth"; // <- caminho relativo
 
export default function Cadastro() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
 
  async function handleRegister(e) {
    e.preventDefault();
    if (loading) return;
 
    const nome = fullName.trim();
    const emailTrim = email.trim();
 
    if (!nome || !emailTrim || !password) {
      alert("Preencha nome, e-mail e senha.");
      return;
    }
    if (password !== confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
 
    setLoading(true);
    try {
      const res = await apiRegister({ nome, email: emailTrim, senha: password });
      if (res && res.ok) {
        alert("Cadastro realizado com sucesso! Agora faça login.");
        navigate("/login");
      } else {
        alert(res?.message || "Não foi possível concluir o cadastro.");
      }
    } catch (err) {
      alert(err?.message || "Erro no cadastro.");
    } finally {
      setLoading(false);
    }
  }
 
  return (
<div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center px-4">
<div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md transition hover:shadow-2xl">
<h1 className="text-3xl font-extrabold text-rose-600 text-center mb-6">
          Criar conta
</h1>
<form onSubmit={handleRegister} className="space-y-4" noValidate>
<div>
<label className="block text-sm font-medium text-gray-700">Nome completo</label>
<input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 mt-1 border rounded-lg shadow-sm focus:ring-2 focus:ring-rose-400 focus:outline-none"
              placeholder="Seu nome"
              required
            />
</div>
<div>
<label className="block text-sm font-medium text-gray-700">E-mail</label>
<input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mt-1 border rounded-lg shadow-sm focus:ring-2 focus:ring-rose-400 focus:outline-none"
              placeholder="voce@exemplo.com"
              required
            />
</div>
<div>
<label className="block text-sm font-medium text-gray-700">Senha</label>
<input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border rounded-lg shadow-sm focus:ring-2 focus:ring-rose-400 focus:outline-none"
              placeholder="••••••••"
              required
              minLength={4}
            />
</div>
<div>
<label className="block text-sm font-medium text-gray-700">Confirmar senha</label>
<input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border rounded-lg shadow-sm focus:ring-2 focus:ring-rose-400 focus:outline-none"
              placeholder="••••••••"
              required
              minLength={4}
            />
</div>
 
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition disabled:opacity-60"
>
            {loading ? "Cadastrando..." : "Cadastrar"}
</button>
</form>
 
        <p className="mt-6 text-gray-700 text-center">
          Já tem uma conta?{" "}
<button
            onClick={() => navigate("/login")}
            className="text-rose-500 font-semibold hover:text-rose-600 transition"
>
            Fazer login
</button>
</p>
</div>
</div>
  );
}