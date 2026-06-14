import Carta from './Carta'
import type { MaoJogadorProps } from '../types/components'

function MaoJogador({ cartas }: MaoJogadorProps) {
  return (
    <section className="mao-jogador">
      <h3>Sua mão</h3>

      <div className="linha-cartas">
        {cartas.map((carta, index) => (
          <Carta key={`${carta}-${index}`} valor={carta} />
        ))}
      </div>
    </section>
  )
}

export default MaoJogador