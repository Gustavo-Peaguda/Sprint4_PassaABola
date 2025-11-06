import React, { useState } from "react";

export default function TimesPage() {
  const [search, setSearch] = useState("");
  const [teamName, setTeamName] = useState("");
  const [teamEmail, setTeamEmail] = useState("");
  const [teamPhone, setTeamPhone] = useState("");
  const [missingPositions, setMissingPositions] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [players, setPlayers] = useState([]);

  const allPositions = [
    "Goleiro",
    "Ala Direito",
    "Ala Esquerdo",
    "Fixo/Zagueiro",
    "Atacante",
    "Volante",
  ];

  const recommendedTeams = [
    { name: "Flamingas FC", openPositions: ["Goleiro", "Atacante"] },
    { name: "Rosas Unidas", openPositions: ["Volante", "Ala Direito"] },
    { name: "Estrelas do Campo", openPositions: ["Ala Esquerdo", "Fixo/Zagueiro"] },
  ];

  const toggleMissingPosition = (pos) => {
    if (missingPositions.includes(pos)) {
      setMissingPositions(missingPositions.filter((p) => p !== pos));
    } else {
      if (missingPositions.length < 13) setMissingPositions([...missingPositions, pos]);
    }
  };

  const addPlayer = () => {
    if (playerName.trim() && players.length < 13) {
      setPlayers([...players, playerName.trim()]);
      setPlayerName("");
    }
  };

  const handleCreateTeam = (e) => {
    e.preventDefault();
    if (!teamName || !teamEmail || !teamPhone) {
      alert("Preencha todos os campos do time!");
      return;
    }
    alert(`Time ${teamName} criado com sucesso!`);
    setTeamName("");
    setTeamEmail("");
    setTeamPhone("");
    setPlayers([]);
    setMissingPositions([]);
  };

  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      {/* Header aesthetic clean */}
      <header className="w-full max-w-5xl bg-gradient-to-r from-rose-100 via-rose-50 to-rose-100 rounded-3xl shadow-lg py-14 px-8 mb-12 flex flex-col items-center text-center">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-rose-600 mb-4">
          Copa Passa a Bola
        </h1>
        <p className="text-gray-700 text-lg lg:text-xl max-w-3xl">
          Crie seu time, encontre jogadoras e participe do campeonato!
        </p>
      </header>

      {/* Conteúdo */}
      <div className="flex flex-col lg:flex-row gap-10 w-full max-w-6xl">
        {/* Buscar Times */}
        <div className="flex-1 bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-rose-500 mb-6">Buscar Times</h3>
          <input
            type="text"
            placeholder="Digite o nome do time"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 mb-6 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
          />
          <div className="space-y-6">
            {recommendedTeams
              .filter((team) =>
                team.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((team, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center shadow-lg hover:shadow-2xl transition cursor-pointer"
                >
                  <div className="mb-4 md:mb-0">
                    <h4 className="text-2xl font-bold text-rose-600">{team.name}</h4>
                    <p className="text-gray-600 mt-1">
                      Vagas abertas: {team.openPositions.join(", ")}
                    </p>
                    <p className="text-gray-500 mt-1">
                      Jogadoras atuais: {13 - team.openPositions.length} / 13
                    </p>
                  </div>
                  <button className="mt-3 md:mt-0 bg-rose-500 text-white px-6 py-3 rounded-2xl hover:bg-rose-600 transition font-semibold shadow-md">
                    Entrar
                  </button>
                </div>
              ))}
          </div>
        </div>

        {/* Criar Time */}
        <div className="flex-1 bg-white rounded-3xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-rose-500 mb-6">Criar Time</h3>
          <form onSubmit={handleCreateTeam} className="space-y-5">
            <input
              type="text"
              placeholder="Nome do time"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
              required
            />
            <input
              type="email"
              placeholder="Email de contato"
              value={teamEmail}
              onChange={(e) => setTeamEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
              required
            />
            <input
              type="tel"
              placeholder="Telefone de contato"
              value={teamPhone}
              onChange={(e) => setTeamPhone(e.target.value)}
              className="w-full px-4 py-3 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
              required
            />

            {/* Posições que o time precisa */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Posições que faltam:
              </label>
              <div className="flex flex-wrap gap-3 mb-3">
                {allPositions.map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => toggleMissingPosition(pos)}
                    className={`px-5 py-2 rounded-full font-medium border-2 transition ${
                      missingPositions.includes(pos)
                        ? "bg-rose-500 text-white border-rose-500"
                        : "bg-white text-gray-700 border-gray-300 hover:border-rose-400"
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
              <p className="text-gray-600">
                Posições selecionadas: {missingPositions.join(", ") || "Nenhuma"}
              </p>
            </div>

            {/* Adicionar Jogadoras (opcional) */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Adicionar Jogadora</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Nome da jogadora"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="flex-1 px-4 py-2 border-2 border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-sm"
                />
                <button
                  type="button"
                  onClick={addPlayer}
                  className="bg-rose-500 text-white px-5 py-2 rounded-2xl hover:bg-rose-600 transition font-semibold"
                >
                  Adicionar
                </button>
              </div>

              <div className="grid gap-2 mt-2">
                {players.map((p, idx) => (
                  <div
                    key={idx}
                    className="bg-rose-50 px-4 py-2 rounded-2xl shadow flex justify-between items-center font-medium text-rose-700"
                  >
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-4">
              <button
                type="submit"
                className="bg-rose-500 text-white px-10 py-3 rounded-2xl hover:bg-rose-600 font-semibold transition shadow-lg"
              >
                Criar Time
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
