import { useMemo } from 'react'
import { usePhrasesStore } from '@/store/phrases'
import PhraseCard from './PhraseCard'

export default function PhraseGrid() {
  const items = usePhrasesStore(s => s.items)
  const query = usePhrasesStore(s => s.query)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? items.filter(i => i.text.toLowerCase().includes(q)) : items
  }, [items, query])

  if (!items.length) return <p className="empty">No hay frases todavía</p>

  return (
    <section className="grid" aria-live="polite">
      {filtered.map(i => <PhraseCard key={i.id} id={i.id} text={i.text} />)}
      {!filtered.length && <p className="empty">Sin resultados</p>}
    </section>
  )
}
