import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <main className="home-container">
      <div className="home-content">
        <h1 className="home-titulo">🂡 Fodinha 🂡</h1>
        <p className="home-descricao">O melhor jogo de cartas para dois jogadores</p>

        <div className="home-regras">
          <h2>Como Jogar</h2>
          <ul>
            <li>Cada jogador recebe 6 cartas</li>
            <li>O objetivo é fazer o total de mãos escolhido, nem mais, nem menos</li>
            <li>Cada jogador possui 10 corações, a cada mão feita a mais, ele perde um coração</li>
            <li>O primeiro jogador a zerar os corações perde</li>
          </ul>
        </div>

        <Link className="home-botao" to="/jogo">
          Começar Jogo
        </Link>
      </div>
    </main>
  )
}

export default Home