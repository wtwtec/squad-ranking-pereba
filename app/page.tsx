'use client';

import { useState } from 'react';

export default function Home() {
  const [isRegistering, setIsRegistering] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg"></div>
            <h1 className="text-2xl font-bold">Squad Jsan85</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-red-600 px-4 py-2 rounded-lg flex items-center">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-sm">LIVE</span>
            </div>
            <a 
              href="https://twitch.tv/jsan85" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors"
            >
              Twitch
            </a>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Squad Ranking
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Cadastre-se e dispute o ranking oficial do squad do Jsan85! 
            Participe de sorteios e mostre quem é o melhor do pelotão. 🎯
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={() => setIsRegistering(true)}
              className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              🎮 Cadastrar no Ranking
            </button>
            <button className="border border-gray-600 hover:border-gray-400 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              📊 Ver Ranking Atual
            </button>
          </div>

          {/* Live Stats */}
          <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">📈 Estatísticas ao Vivo</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-green-400">24</div>
                <div className="text-gray-400">Jogadores</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">156</div>
                <div className="text-gray-400">Partidas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400">12h</div>
                <div className="text-gray-400">Tempo Total</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-400">8</div>
                <div className="text-gray-400">Online Agora</div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Modal */}
        {isRegistering && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-6">🎮 Cadastro no Ranking</h2>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Twitch Username</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white"
                    placeholder="seu_usuario_twitch"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">EA/Game Username</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white"
                    placeholder="SeuNickNoJogo"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Plataforma</label>
                  <select className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white">
                    <option value="pc">PC</option>
                    <option value="ps5">PlayStation</option>
                    <option value="xbox">Xbox</option>
                  </select>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsRegistering(false)}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 py-3 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded-lg transition-colors"
                  >
                    Cadastrar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-750 transition-colors">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold mb-4">Ranking Competitivo</h3>
            <p className="text-gray-300">
              Dispute a primeira posição com seus amigos. Sistema de pontos dinâmico e balanceado.
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-750 transition-colors">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-2xl font-bold mb-4">Sorteios Exclusivos</h3>
            <p className="text-gray-300">
              Participe de sorteios mensais. Quanto mais ativo, mais chances de ganhar!
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-750 transition-colors">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-4">Estatísticas Detalhadas</h3>
            <p className="text-gray-300">
              Acompanhe seu progresso com stats em tempo real e históricos completos.
            </p>
          </div>
        </section>

        {/* Current Top Players */}
        <section className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">👑 Top do Ranking</h2>
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="space-y-4">
              {[1, 2, 3].map((position) => (
                <div key={position} className="flex items-center justify-between p-4 bg-gray-750 rounded">
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 flex items-center justify-center rounded-full ${
                      position === 1 ? 'bg-yellow-500' : 
                      position === 2 ? 'bg-gray-400' : 'bg-orange-500'
                    }`}>
                      {position}
                    </div>
                    <div>
                      <div className="font-semibold">Player{position}</div>
                      <div className="text-sm text-gray-400">Twitch: player{position}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-green-400">
                      {position === 1 ? '1,850' : position === 2 ? '1,720' : '1,680'} pts
                    </div>
                    <div className="text-sm text-gray-400">
                      {position === 1 ? '12h com Jsan85' : position === 2 ? '8h com Jsan85' : '15h com Jsan85'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-700 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-400">
          <p>© 2024 Squad Ranking Jsan85. Não afiliado com EA Games.</p>
          <p className="mt-2">Desenvolvido com ❤️ para a comunidade</p>
        </div>
      </footer>
    </div>
  );
}