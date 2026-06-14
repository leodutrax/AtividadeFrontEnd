import type { CartaProps } from '../types/components'

function Carta({ valor, virada = false }: CartaProps) {
  if (virada) {
    return (
      <div className="carta-virada">
        <span className="verso-carta">🂠</span>
      </div>
    )
  }

  return <div className="carta">{valor}</div>
}

export default Carta