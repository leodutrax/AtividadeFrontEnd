import { PainelControleOponenteProps } from '../types/components';

function PainelControleOponente({
  pontosOponenteRodada,
  pontosTotaisOponente,
}: PainelControleOponenteProps){
    return (
        <section className = "bloco-demo">
            <h3>Oponente</h3>
            <p>Pontos Do Oponente Na Rodada: {pontosOponenteRodada}</p>
            <p>Pontos Totais do Oponente: {pontosTotaisOponente}</p>
            <section className="bloco-componentes">
            </section>
        </section>
    )
}

export default PainelControleOponente