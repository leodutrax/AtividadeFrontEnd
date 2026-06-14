import type { MesaPrincipalProps } from '../types/components'

function MesaPrincipal({ statusRodada }: MesaPrincipalProps) {
  return (
    <div className="espaco-cartas-jogadas">
      <p>{statusRodada}</p>
    </div>
  )
}

export default MesaPrincipal 