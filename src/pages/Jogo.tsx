import { useState } from 'react'
import { Link } from 'react-router-dom'
import TituloSecao from '../components/TituloSecao'
import MaoJogador from '../components/MaoJogador'
import MaoOponente from '../components/MaoOponente'
import CartaDeVira from '../components/CartaDeVira'
import PainelControle from '../components/PainelControle'
import PainelControleOponente from '../components/PainelControleOponente'
import MesaPrincipal from '../components/MesaPrincipal'
import '../App.css'

function Jogo() {
  const cartasJogador = ['AS', '10H', '8S', 'JH', 'QS', '2H']
  const cartasOponente = ['2H', '5H', 'QS', 'KH', '5S', '1H']
  const cartaDeVira = '10Q'

  const [pontosTotaisJogador, setPontosTotaisJogador] = useState(10)
  const [pontosJogadorRodada, setPontosJogadorRodada] = useState(0)

  const [pontosTotaisOponente, setPontosTotaisOponente] = useState(10)
  const [pontosOponenteRodada, setPontosOponenteRodada] = useState(0)
  
  const [numeroSelecionado, setNumeroSelecionado] = useState(1)
  const [statusRodada, setStatusRodada] = useState('Aguardando palpite do jogador')

  function handleNumeroChange(event: React.ChangeEvent<HTMLSelectElement>) {
    setNumeroSelecionado(Number(event.target.value))
  }

  function confirmarJogada() {
    setNumeroSelecionado(numeroSelecionado)
    setStatusRodada(`Jogador confirmou ${numeroSelecionado} mão(s) para esta rodada`)
  }

  return (
    <main>
      <Link to="/" className="botao-voltar">
        ← Voltar
      </Link>

      <TituloSecao />

      <section className="mesa-jogo">
        <MaoOponente cartas={cartasOponente} />

        <PainelControleOponente
          pontosOponenteRodada={pontosOponenteRodada}
          pontosTotaisOponente={pontosTotaisOponente}
        />

        <div className="area-meio">
          <div className="carta-vira-container">
            <h3>Carta de Vira:</h3>
            <CartaDeVira carta={cartaDeVira} />
          </div>

          <MesaPrincipal statusRodada={statusRodada} />
        </div>

        <MaoJogador cartas={cartasJogador} />
      </section>

      <PainelControle
        pontosJogadorRodada={pontosJogadorRodada}
        pontosTotaisJogador={pontosTotaisJogador}
        numeroSelecionado={numeroSelecionado}
        onNumeroChange={handleNumeroChange}
        onConfirmarJogada={confirmarJogada}
      />
    </main>
  )
}

export default Jogo