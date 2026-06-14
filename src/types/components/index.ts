import type { ChangeEvent } from 'react'

export interface PainelControleProps {
  pontosJogadorRodada: number
  pontosTotaisJogador: number
  numeroSelecionado: number
  onNumeroChange: (event: ChangeEvent<HTMLSelectElement>) => void
  onConfirmarJogada: () => void
}

export interface PainelControleOponenteProps {
  pontosOponenteRodada: number
  pontosTotaisOponente: number
}

export interface CartaProps {
  valor: string
  virada?: boolean
}

export interface CartaDeViraProps {
  carta: string
}

export interface MaoJogadorProps {
  cartas: string[]
}

export interface MaoOponenteProps {
  cartas: string[]
}

export interface MesaPrincipalProps {
  statusRodada: string
}