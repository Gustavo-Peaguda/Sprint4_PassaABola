// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as apiLogin } from "../src/auth"; // <- caminho relativo
 
export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
 
  async function handleLogin(e) {
    e.preventDefault();
    if (loading) return;
 
    setLoading(true);
    try {
      const res = await apiLogin(email, senha);
      if (res && res.ok) {
        onLogin && onLogin(res.user);
        navigate("/");
      }
    } catch (err) {
      alert(err.message || "Erro na requisição");
    } finally {
      setLoading(false);
    }
  }
 
  return (
<div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center px-4">
<div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md transition hover:shadow-2xl">
<h1 className="text-4xl lg:text-5xl font-extrabold text-rose-600 text-center mb-6">
          Bem-vindo(a)!
</h1>
<p className="text-gray-700 text-center text-lg mb-8">
          Faça login para acessar todos os recursos.
</p>
 
        <form onSubmit={handleLogin} className="space-y-4" noValidate>
<div>
<label className="block text-sm font-medium text-gray-700">E-mail</label>
<input
              type="email"
              className="w-full px-3 py-2 mt-1 border rounded-lg shadow-sm focus:ring-2 focus:ring-rose-400 focus:outline-none"
              placeholder="email@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
</div>
 
          <div>
<label className="block text-sm font-medium text-gray-700">Senha</label>
<input
              type="password"
              className="w-full px-3 py-2 mt-1 border rounded-lg shadow-sm focus:ring-2 focus:ring-rose-400 focus:outline-none"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              minLength={4}
            />
</div>
 
        <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition disabled:opacity-60"
>
            {loading ? "Entrando..." : "Entrar"}
</button>
</form>
 
        <p className="mt-6 text-gray-700 text-center">
          Não tem uma conta?{" "}
<Link
            to="/cadastro"
            className="text-rose-500 font-semibold hover:text-rose-600 transition"
>
            Cadastre-se
</Link>
</p>
</div>
</div>
  );
}