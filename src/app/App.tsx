import PhraseForm from '@/components/PhraseForm'
import SearchBox from '@/components/SearchBox'
import PhraseGrid from '@/components/PhraseGrid'
import './index.css'

export default function App() {
  return (
    <main className="container">
      <h1>Phrase Board</h1>
      <SearchBox />
      <PhraseForm />
      <PhraseGrid />
    </main>
  )
}
