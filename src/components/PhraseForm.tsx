import { useRef, useState } from 'react'
import { usePhrasesStore } from '@/store/phrases'

export default function PhraseForm() {
  const add = usePhrasesStore(s => s.add)
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    add(text)
    setText('')
    inputRef.current?.focus()
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <label htmlFor="phrase">Nueva frase</label>
      <input id="phrase" ref={inputRef} value={text} onChange={e => setText(e.target.value)} placeholder="Escribí tu frase" />
      <button type="submit" disabled={!text.trim()}>Agregar</button>
    </form>
  )
}
