import { BookOpenCheck, ClipboardCheck, Layers } from 'lucide-react'

export function BonusCoverVisual({ id }: { id: 'atlas' | 'flashcards' | 'casos' | string }) {
  if (id === 'atlas') {
    return (
      <div className="bonus-visual bonus-visual-atlas" aria-hidden="true">
        <div className="bonus-book">
          <div className="bonus-book-spine" />
          <div className="bonus-book-face">
            <span className="bonus-book-kicker">Material Complementar</span>
            <BookOpenCheck size={32} />
            <strong>Atlas de Classes Farmacológicas</strong>
            <small>Mecanismos · Locais de Ação · Sistemas</small>
          </div>
        </div>
      </div>
    )
  }

  if (id === 'flashcards') {
    return (
      <div className="bonus-visual bonus-visual-cards" aria-hidden="true">
        <div className="bonus-deck-back" />
        <div className="bonus-deck-mid" />
        <div className="bonus-deck-front">
          <span className="bonus-book-kicker">Memória Ativa</span>
          <Layers size={30} />
          <strong>100 Flashcards</strong>
          <small>Pergunta na frente · Resumo visual no verso</small>
        </div>
      </div>
    )
  }

  return (
    <div className="bonus-visual bonus-visual-cases" aria-hidden="true">
      <div className="bonus-clipboard">
        <div className="bonus-clip" />
        <span className="bonus-book-kicker">Prática Comentada</span>
        <ClipboardCheck size={30} />
        <strong>+100 Casos Clínicos</strong>
        <small>Situações reais · Gabarito comentado</small>
      </div>
    </div>
  )
}
