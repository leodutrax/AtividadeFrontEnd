import { PainelControleProps } from '../types/components';

function PainelControle({
  pontosJogadorRodada,
  pontosTotaisJogador,
  numeroSelecionado,
  onNumeroChange,
  onConfirmarJogada
}: PainelControleProps){
    return (
        <section className = "bloco-demo">
            <h3>Controles</h3>
            <p>Pontos Do Jogador Na Rodada: {pontosJogadorRodada}</p>
            <p>Pontos Totais do Jogador: {pontosTotaisJogador} </p>

            <label htmlFor="numero-selecionado">Quantidade de mãos:</label>
            <select
              id="numero-selecionado"
              value={numeroSelecionado}
              onChange={onNumeroChange}
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
              <option value={5}>5</option>
              <option value={6}>6</option>
            </select>
            <p> </p>
            <button type="button" onClick={onConfirmarJogada}>Confirmar jogada</button>
            <section className="bloco-componentes">
            </section>
        </section>
    )
}

export default PainelControle