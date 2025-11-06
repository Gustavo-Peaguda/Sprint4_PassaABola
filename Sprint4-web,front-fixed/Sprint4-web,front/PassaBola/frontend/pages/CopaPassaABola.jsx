import { Link } from "react-router-dom";

export default function CopaPassaBola() {
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4">
      {/* Header */}
      <header className="w-full max-w-5xl mx-auto bg-gradient-to-r from-rose-200 via-rose-50 to-rose-200 rounded-3xl shadow-xl py-14 px-8 mb-16 flex flex-col items-center text-center">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-rose-700 mb-4 drop-shadow-md">
          Copa Passa a Bola
        </h1>
        <p className="text-gray-700 text-lg max-w-2xl leading-relaxed">
          Cadastre jogadoras, organize times, veja informações gerais e acompanhe o chaveamento dos jogos.
        </p>
      </header>

      {/* Botões de Navegação */}
      <main>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          {/* Botão Cadastro Jogadora */}
          <Link
            to="/copa/cadastro-jogadora"
            className="bg-white text-rose-600 py-10 px-6 rounded-2xl text-center shadow-lg hover:shadow-2xl hover:scale-105  transition-all duration-300 flex flex-col items-center"
          >
            <span className="text-2xl font-bold">Cadastro Jogadora</span>
            <p className="mt-3 text-sm text-gray-700">
              Cadastre novas jogadoras para participarem da Copa.
            </p>
          </Link>

          {/* Botão Times */}
          <Link
            to="/copa/times"
            className="bg-white text-rose-600 py-10 px-6 rounded-2xl text-center shadow-lg hover:shadow-2xl hover:scale-105  transition-all duration-300 flex flex-col items-center"
          >
            <span className="text-2xl font-bold">Times</span>
            <p className="mt-3 text-sm text-gray-700">
              Gerencie os times participantes da competição.
            </p>
          </Link>

          {/* Botão Infos */}
          <Link
            to="/copa/infos"
            className="bg-white text-rose-600 py-10 px-6 rounded-2xl text-center shadow-lg hover:shadow-2xl hover:scale-105  transition-all duration-300 flex flex-col items-center"
          >
            <span className="text-2xl font-bold">Informações</span>
            <p className="mt-3 text-sm text-gray-700">
              Confira as informações gerais sobre a Copa.
            </p>
          </Link>

          {/* Botão Chaveamento */}
          <Link
            to="/copa/chaveamento"
            className="bg-white text-rose-600 py-10 px-6 rounded-2xl text-center shadow-lg hover:shadow-2xl hover:scale-105  transition-all duration-300 flex flex-col items-center"
          >
            <span className="text-2xl font-bold">Chaveamento</span>
            <p className="mt-3 text-sm text-gray-700">
              Veja como está o chaveamento dos jogos.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
