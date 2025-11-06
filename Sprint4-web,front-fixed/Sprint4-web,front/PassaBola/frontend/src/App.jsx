import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "/pages/Home";
import CopaPassaABola from "/pages/CopaPassaABola";
import Login from "/pages/Login";
import Cadastro from "/pages/Cadastro";
import EncontroSemanal from "/pages/EncontroSemanal";
import MeusJogos from "/pages/MeusJogos";
import Contato from "/pages/Contato";
import Loja from "/pages/Loja"
import Carrinho from "/pages/Carrinho";
import CadastroJogadora from "/pages/CadastroJogadora";
import Times from "/pages/Times";
import Infos from "/pages/Infos";
import Chaveamento from "/pages/Chaveamento";
import { checkAuth, logout as apiLogout } from "./auth";
import logo from "./assets/logo.webp";


function Nav({ authenticated, onLogout, showPrompt, toggleMenu }) {
  const navigate = useNavigate();
  const publicPaths = ["/", "/login", "/contato"];

  function handleClick(e, to) {
    e.preventDefault();
    if (publicPaths.includes(to) || authenticated) {
      navigate(to);
    } else {
      showPrompt();
    }
  }

	  return (
	    <nav className={`flex flex-col md:flex-row md:space-x-6 font-medium text-lg ${toggleMenu ? 'p-4 space-y-2' : 'hidden md:flex'}`}>
      {[
        { to: "/", text: "Home" },
        { to: "/copa", text: "Copa Passa Bola" },
        { to: "/encontro-semanal", text: "Encontro Semanal" },
        { to: "/meus-jogos", text: "Meus Jogos" },
        { to: "/contato", text: "Contato" },
        { to: "/loja", text: "Loja" },
        { to: "/carrinho", text: "Carrinho" },
        { to: "/login", text: "Login" },
      ].map((link, idx) => (
        <a
          key={idx}
          href={link.to}
	          onClick={(e) => { handleClick(e, link.to); if (toggleMenu) toggleMenu(); }}
          className="relative group transition"
        >
	          {link.text}
	          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-rose-300 transition-all duration-300 group-hover:w-full hidden md:block"></span>
	        </a>
      ))}

      {authenticated && (
	          <button
	            onClick={async () => {
	              await apiLogout();
	              onLogout();
	              if (toggleMenu) toggleMenu();
	            }}
	            className="md:ml-4 px-3 py-1 text-lg bg-white border rounded text-rose-600 font-semibold"
	          >
          Sair
        </button>
      )}
    </nav>
  );
}

	function AppInner() {
	  const [authenticated, setAuthenticated] = useState(false);
	  const [showPromptFlag, setShowPromptFlag] = useState(false);
	  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // check auth on mount
    (async () => {
      try {
        const res = await checkAuth();
        setAuthenticated(!!res.authenticated);
      } catch (e) {
        setAuthenticated(false);
      }
    })();
  }, []);

  function showPrompt() {
    setShowPromptFlag(true);
    setTimeout(() => setShowPromptFlag(false), 2600);
  }

  function handleLogout() {
    setAuthenticated(false);
  }

	  return (
	    <Router>
	      <div className="min-h-screen flex flex-col">
	        <header className="bg-gradient-to-r from-rose-600 via-pink-500 to-rose-700 text-white shadow-lg sticky top-0 z-50">
	          {/* Menu Mobile */}
	          {isMenuOpen && (
	            <div className="md:hidden absolute top-full left-0 w-full bg-rose-600 shadow-xl z-40">
	              <Nav authenticated={authenticated} onLogout={handleLogout} showPrompt={showPrompt} toggleMenu={() => setIsMenuOpen(false)} />
	            </div>
	          )}
          <div className="container mx-auto flex justify-between items-center px-6 py-3 relative">
            {/* Logo + Nome */}
            <div className="flex items-center gap-4">
              <img src={logo} alt="logo" className="h-25 w-auto" />
              <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-sm">
                Passa a Bola
              </h1>
            </div>

	            {/* Menu Desktop */}
	            <div className="hidden md:flex items-center gap-4">
	              <Nav authenticated={authenticated} onLogout={handleLogout} showPrompt={showPrompt} />
	            </div>
	            {/* Menu Mobile Button */}
	            <button className="md:hidden text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
	              {isMenuOpen ? '✕' : '☰'}
	            </button>
          </div>
        </header>

        <main className="bg-rose-50">
          {showPromptFlag && (
            <div className="fixed top-24 right-4 bg-white border border-rose-200 p-3 rounded shadow z-50 text-sm text-rose-600">
              Faça login para utilizar essa funcionalidade
            </div>
          )}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/copa" element={<CopaPassaABola />} />
            <Route path="/loja" element={<Loja />} />
            <Route path="/encontro-semanal" element={<EncontroSemanal />} />
            <Route path="/meus-jogos" element={<MeusJogos />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/login" element={<Login onLogin={() => setAuthenticated(true)} />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/copa/cadastro-jogadora" element={<CadastroJogadora />} />
            <Route path="/copa/times" element={<Times />} />
            <Route path="/copa/infos" element={<Infos />} />
            <Route path="/copa/chaveamento" element={<Chaveamento />} />
            <Route path="/carrinho" element={<Carrinho />} />
      </Routes>
        </main>

        <footer className="bg-rose-50">
          <div className="container mx-auto text-center text-gray-600 text-sm">
            © {new Date().getFullYear()} Passa a Bola ⚽ - Todos os direitos reservados
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default function App() {
  return <AppInner />;
}
