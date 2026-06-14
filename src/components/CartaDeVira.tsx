import Carta from './Carta'
import type { CartaDeViraProps } from '../types/components'

function CartaDeVira({ carta }: CartaDeViraProps) {
  return (
    <div className="carta-de-vira">
      <Carta valor={carta} />
    </div>
  )
}

export default CartaDeVira