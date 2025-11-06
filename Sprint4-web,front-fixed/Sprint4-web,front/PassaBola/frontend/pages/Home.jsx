import React from "react";

import { Link } from "react-router-dom";
import brabas from "../src/assets/brabas.png"
import libertadores from "../src/assets/libertadores.png"
import copa from "../src/assets/copa.png"


export default function Home() {

  const noticias = [

    {

      id: 1,

      titulo: "Corinthians vence o Cruzeiro na Neo Química Arena e é hepta do Brasileirão Feminino",

      descricao: "Na manhã de domingo, o Corinthians escreveu mais um capítulo glorioso na sua história no futebol feminino. Diante de mais de 40 mil torcedores, as Brabas venceram por 1x0 o Cruzeiro e garantiram o hepta campeonato.",
      
      imagem : brabas
      

    },

    {

      id: 2,

      titulo: "Libertadores Feminina: torneio terá VAR em todas as partidas pela primeira vez na história",

      descricao: "O torneio deste ano será disputado em Buenos Aires, na Argentina, com Corinthians, Ferroviária e São Paulo representando o Brasil. A disputa será em outubro, do dia 2 ao dia 18.",
      imagem : libertadores

   

    },

    {

      id: 3,

      titulo: "Oitavas de final da Copa do Brasil Feminina 2025 acontecem nesta semana",

      descricao: "Partidas ocorrem nos dias 16, 17 e 18 de setembro, em jogos únicos, que valem vaga nas quartas de final; em caso de empate, decisão será nos pênaltis.",
      imagem : copa



    },

  ];

  const proximosJogos = [

    { id: 1, Campeonato: "Copa do Brasil", timeA: "Corinthians", timeB: "Juventude", data: "17/09", horario: "15:00" },

    { id: 2, Campeonato: "Copa do Brasil", timeA: "São Paulo", timeB: "Flamengo", data: "17/09", horario: "18:00" },

    { id: 3, Campeonato: "Copa do Brasil", timeA: "Palmeiras", timeB: "América-MG", data: "17/09", horario: "19:00" },

  ];

  return (
    <div className="min-h-screen bg-rose-50">

      {/* ======= HEADER ======= */}
     

      {/* ======= SEÇÃO DE NOTÍCIAS ======= */}
      <section className="container mx-auto px-6 py-10">
        <h2 className="text-4xl font-bold text-rose-600 mb-6 text-center">

          Notícias do Futebol Feminino
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {noticias.map((noticia) => (
            <div

              key={noticia.id}

              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              <img

                src={noticia.imagem}

                alt={noticia.titulo}

                className="w-full h-48 object-cover"

              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-rose-600 mb-2">

                  {noticia.titulo}
                </h3>
                <p className="text-gray-700">{noticia.descricao}</p>
              </div>
            </div>

          ))}
        </div>
      </section>

      {/* ======= SEÇÃO DE PRÓXIMOS JOGOS ======= */}
      <section className="bg-rose-100 py-10">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-rose-600 mb-6 text-center">

            Próximos Jogos
          </h2>
          <div className="space-y-4">

            {proximosJogos.map((jogo) => (
              <div

                key={jogo.id}

                className="bg-white flex items-center justify-between px-6 py-4 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <span  className="text-gray-700 font-semibold">
                  {jogo.Campeonato}
                </span>
                <span className="text-gray-700 font-semibold">

                  {jogo.timeA} vs {jogo.timeB}
                </span>
                
                <span className="text-gray-600">

                  {jogo.data} • {jogo.horario}
                </span>
              </div>

            ))}
          </div>
        </div>
      </section>


    </div>

  );

}