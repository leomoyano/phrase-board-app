import { useEffect, useState } from 'react'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { usePhrasesStore } from '@/store/phrases'

export default function SearchBox() {
  const setQuery = usePhrasesStore(s => s.setQuery)
  const [raw, setRaw] = useState('')
  const debounced = useDebouncedValue(raw, 150)

  useEffect(() => { setQuery(debounced) }, [debounced, setQuery])

  return (
    <div className="search">
      <label htmlFor="search">Buscar</label>
      <input id="search" value={raw} onChange={e => setRaw(e.target.value)} placeholder="Filtra al escribir…" />
    </div>
  )
}
