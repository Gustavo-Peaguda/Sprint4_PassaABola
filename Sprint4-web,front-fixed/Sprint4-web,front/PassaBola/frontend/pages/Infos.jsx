import React from "react";

export default function Info() {
  return (
    <div className="min-h-screen bg-rose-50 flex flex-col items-center py-12 px-4">
      {/* Header */}
      <header className="w-full max-w-5xl bg-gradient-to-r from-rose-200 via-rose-50 to-rose-200 rounded-3xl shadow-xl py-16 px-10 mb-16 flex flex-col items-center text-center">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-rose-700 mb-6">
          Informações 
        </h1>
      </header>

      {/* Conteúdo principal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-6xl">
        {/* Regulamento */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-rose-600 mb-8 border-b-2 border-rose-200 pb-3">
            Regulamento
          </h2>
          <ul className="space-y-5 text-gray-700 text-lg leading-relaxed">
            <li>
              <strong>Idade mínima:</strong> Todos os participantes devem ter 18 anos completos na data da primeira partida.
            </li>
            <li>
              <strong>Número de jogadoras:</strong> Cada time deve inscrever no mínimo 7 jogadoras e no máximo 13, garantindo a substituição estratégica durante as partidas.
            </li>
            <li>
              <strong>Tempo de jogo:</strong> As partidas serão disputadas em 2 tempos de 25 minutos cada, com intervalo de 10 minutos entre os tempos.
            </li>
            <li>
              <strong>Regras oficiais:</strong> Serão aplicadas as regras oficiais do fut7, incluindo conduta, substituições, faltas e fair play obrigatório.
            </li>
            <li>
              <strong>Uniformes:</strong> Todos os times devem apresentar uniformes padronizados, numerados e dentro das normas estabelecidas pelo regulamento.
            </li>
            <li>
              <strong>Penalidades:</strong> Descumprimento de regras pode resultar em advertências, perda de pontos ou desclassificação, conforme gravidade da infração.
            </li>
            <li>
              <strong>Desempate:</strong> Em caso de empate no tempo noramal, o vencedor será decidito em uma disputa de shoot-out.
            </li>
          </ul>
        </div>

        {/* Detalhes do Campeonato */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-rose-600 mb-8 border-b-2 border-rose-200 pb-3">
            Detalhes do Campeonato
          </h2>
          <ul className="space-y-5 text-gray-700 text-lg leading-relaxed">
            <li>
              <strong>Formato:</strong> O campeonato será disputado em formato mata-mata, com oitavas de final, quartas de final, semifinais e final, garantindo competitividade e oportunidades para todos os times.
            </li>
            <li>
              <strong>Local:</strong> As partidas ocorrerão em campos parceiros da organização, com infraestrutura adequada e sinalização para conforto e segurança das atletas.
            </li>
            <li>
              <strong>Premiação:</strong> Troféus para o time campeã e premiações individuais para destaques em cada posição.
            </li>
            <li>
              <strong>Inscrição:</strong> Realizada exclusivamente pelo site oficial da Copa Passa a Bola, respeitando prazos e critérios do regulamento.
            </li>
            <li>
              <strong>Documentação:</strong> Todos os participantes devem assinar termo de responsabilidade e consentimento, concordando com regras, regulamento e segurança do campeonato.
            </li>
            
            <li>
              <strong>Compromisso com datas:</strong> As equipes devem comparecer nas datas previamente definidas para cada partida, conforme calendário divulgado.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
