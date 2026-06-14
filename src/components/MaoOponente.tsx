import Carta from './Carta'
import type { MaoOponenteProps } from '../types/components'

function MaoOponente({ cartas }: MaoOponenteProps) {
  return (
    <section className="mao-oponente">
      <h3>Mão do Oponente</h3>

      <div className="linha-cartas-oponente">
        {cartas.map((carta, index) => (
          <Carta key={`${carta}-${index}`} valor={carta} virada />
        ))}
      </div>
    </section>
  )
}

export default MaoOponente