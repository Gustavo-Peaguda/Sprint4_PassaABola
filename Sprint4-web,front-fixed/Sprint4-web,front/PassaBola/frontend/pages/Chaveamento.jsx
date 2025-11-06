import React from "react";

export default function Chaveamento() {
  return (
    <div className="relative min-h-screen overflow-hidden p-10 bg-rose-50">
      {/* Header inspirado no primeiro código */}
      <header className="w-full max-w-5xl mx-auto bg-gradient-to-r from-rose-100 via-rose-50 to-rose-100 rounded-3xl shadow-lg py-14 px-8 mb-12 flex flex-col items-center text-center">
        <h1 className="text-5xl lg:text-6xl font-extrabold text-rose-600 mb-4">
          Chaveamento - Copa Passa a Bola
        </h1>
        <p className="text-gray-700 text-lg lg:text-xl max-w-3xl">
          Acompanhe os confrontos e veja o caminho até o campeão!
        </p>
      </header>

      {/* Card com chaveamento + degrade dentro */}
      <div className="relative z-10 flex justify-center">
        <div className="bg-gradient-to-r from-pink-400 via-pink-300 to-purple-500 animate-gradient-x rounded-2xl shadow-2xl p-8">
          {/* Keyframes Tailwind */}
          <style>
            {`
              @keyframes gradient-x {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-gradient-x {
                background-size: 300% 300%;
                animation: gradient-x 10s ease infinite;
              }
            `}
          </style>

          <div className="grid grid-cols-7 gap-8 items-center">
            {/* Oitavas esquerda */}
            <div className="space-y-6">
              {["Passa a Bola FC", "Águias do Fut", "Estrelas", "União Girls"].map(
                (time, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl shadow-2xl p-3 w-44 h-16 text-center flex items-center justify-center font-semibold text-pink-700 hover:bg-pink-50 transition duration-300"
                  >
                    {time}
                  </div>
                )
              )}
            </div>

            {/* Quartas esquerda */}
            <div className="flex flex-col justify-around space-y-12">
              {["Passa a Bola FC", "União Girls"].map((time, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-2xl p-3 w-44 h-16 text-center flex items-center justify-center font-semibold text-pink-600 hover:bg-pink-50 transition duration-300"
                >
                  {time}
                </div>
              ))}
            </div>

            {/* Semi esquerda */}
            <div className="flex flex-col justify-center">
              <div className="bg-white rounded-xl shadow-2xl p-3 w-44 h-16 text-center flex items-center justify-center font-semibold text-pink-500">
                Passa a Bola FC
              </div>
            </div>

            {/* Final (CENTRO) */}
            <div className="flex flex-col justify-center items-center space-y-4">
              <div className="bg-pink-200 rounded-xl shadow-2xl p-3 w-52 h-16 text-center flex items-center justify-center font-bold text-pink-900">
                Final
              </div>
              <div className="bg-pink-500 text-white rounded-xl shadow-2xl p-3 w-52 h-16 text-center flex items-center justify-center font-extrabold text-lg">
                CAMPEÃO: Passa a Bola FC
              </div>
            </div>

            {/* Semi direita */}
            <div className="flex flex-col justify-center">
              <div className="bg-white rounded-xl shadow-2xl p-3 w-44 h-16 text-center flex items-center justify-center font-semibold text-purple-600">
                Panteras
              </div>
            </div>

            {/* Quartas direita */}
            <div className="flex flex-col justify-around space-y-12">
              {["Panteras", "Furacão Rosa"].map((time, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-2xl p-3 w-44 h-16 text-center flex items-center justify-center font-semibold text-purple-600 hover:bg-purple-50 transition duration-300"
                >
                  {time}
                </div>
              ))}
            </div>

            {/* Oitavas direita */}
            <div className="space-y-6">
              {["Panteras", "Rosa Negra", "Furacão Rosa", "Dream Team"].map(
                (time, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl shadow-2xl p-3 w-44 h-16 text-center flex items-center justify-center font-semibold text-purple-700 hover:bg-purple-50 transition duration-300"
                  >
                    {time}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
