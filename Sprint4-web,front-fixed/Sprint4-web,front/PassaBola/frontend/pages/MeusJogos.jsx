import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

// Dados simulados (encontros semanais)
const encontros = [
  { dia: "Segunda-feira", horario: "19:00", local: "Campo A", vagasRestantes: 5, data: "2025-11-10" },
  { dia: "Quarta-feira", horario: "20:00", local: "Campo B", vagasRestantes: 2, data: "2025-11-12" },
];

// Estatísticas simuladas (sem backend)
const fallbackStats = {
  totalJogadoras: 207,
  timesCadastrados: 21,
  proximosJogos: 10,
  vendasLoja: 420,
  vitorias: 8,
  empates: 5,
  derrotas: 3,
};

// Dados do gráfico (baseados em fallbackStats)
const fallbackPieData = [
  { name: "Vitórias", value: fallbackStats.vitorias, color: "#4CAF50" },
  { name: "Empates", value: fallbackStats.empates, color: "#FFC107" },
  { name: "Derrotas", value: fallbackStats.derrotas, color: "#F44336" },
];

// Cartão de estatística (mantendo estilo original)
const StatCard = ({ title, value, color }) => (
  <div className="bg-white rounded-2xl shadow-md p-4 w-full sm:w-1/3">
    <p className={`text-sm font-medium ${color}`}>{title}</p>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

// Dashboard com gráfico (local e funcional)
const GameStatsDashboard = () => {
  const [stats, setStats] = useState(fallbackStats);
  const [dashboardData, setDashboardData] = useState(fallbackPieData);
  const [loading, setLoading] = useState(true);
  const COLORS = ["#4CAF50", "#FFC107", "#F44336"];

  // Simula atualização periódica dos dados
  useEffect(() => {
    setLoading(true);

    // Simula uma pequena variação aleatória nos valores (para parecer dinâmico)
    const updateData = () => {
      const updatedStats = {
        ...stats,
        vitorias: Math.max(0, stats.vitorias + (Math.random() > 0.5 ? 1 : 0)),
        empates: stats.empates,
        derrotas: stats.derrotas,
      };
      const updatedPie = [
        { name: "Vitórias", value: updatedStats.vitorias, color: "#4CAF50" },
        { name: "Empates", value: updatedStats.empates, color: "#FFC107" },
        { name: "Derrotas", value: updatedStats.derrotas, color: "#F44336" },
      ];
      setStats(updatedStats);
      setDashboardData(updatedPie);
      setLoading(false);
    };

    updateData();
    const interval = setInterval(updateData, 15000); // atualiza a cada 15s

    return () => clearInterval(interval);
  }, []); // apenas uma vez

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <h3 className="text-2xl font-bold text-rose-700 mb-4 pb-2">
          Estatísticas do Torneio
        </h3>
        {loading && <p className="text-gray-600 mb-2">Carregando estatísticas...</p>}

        <div className="flex flex-col md:flex-row gap-4">
          <StatCard
            title="Total Jogadoras"
            value={stats.totalJogadoras}
            color="text-rose-600"
          />
          <StatCard
            title="Times Cadastrados"
            value={stats.timesCadastrados}
            color="text-pink-500"
          />
          <StatCard
            title="Próximos Jogos"
            value={stats.proximosJogos}
            color="text-green-600"
          />
        </div>
      </div>

      {/* Gráfico de desempenho */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-2xl font-bold text-rose-700 mb-4 pb-2">
          Desempenho do Time
        </h3>

        <div className="w-full h-64 min-w-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <PieChart>
              <Pie
                data={dashboardData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={4}
                dataKey="value"
                labelLine={false}
                nameKey="name"
                isAnimationActive={false}
              >
                {dashboardData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color || COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend layout="horizontal" verticalAlign="bottom" align="center" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// Página principal Meus Jogos
export default function MeusJogos() {
  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      {/* Cabeçalho */}
      <header className="w-full max-w-5xl bg-gradient-to-r from-rose-100 to-rose-200 rounded-2xl shadow-xl py-16 px-10 mb-16 flex flex-col items-center text-center">
        <h1 className="text-5xl lg:text-6xl font-extrabold tracking-wide text-rose-700">
          Meus Jogos
        </h1>
        <p className="mt-4 text-rose-600 max-w-2xl">
          Aqui você acompanha seus encontros, próximos jogos e estatísticas da Copa Passa a Bola.
        </p>
      </header>

      <main className="w-full max-w-5xl">
        <GameStatsDashboard />

        {/* Encontros semanais */}
        <div className="bg-white rounded-2xl shadow-md p-6 mt-8">
          <h3 className="text-2xl font-bold text-rose-700 mb-4">Encontros Semanais</h3>
          <p className="text-gray-700 mb-4">
            Aqui você encontra os encontros semanais que você costuma participar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {encontros.map((e, idx) => (
              <div key={idx} className="p-4 border rounded-lg">
                <p className="text-gray-700 mb-1"><strong>Dia:</strong> {e.dia}</p>
                <p className="text-gray-700 mb-1"><strong>Horário:</strong> {e.horario}</p>
                <p className="text-gray-700 mb-1"><strong>Local:</strong> {e.local}</p>
                <p className="text-gray-700"><strong>Vagas:</strong> {e.vagasRestantes}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
