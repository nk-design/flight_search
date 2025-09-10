import React, { useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import Results from '../components/Results'
import { useSearchStore } from '../stores/searchStore'

export default function Home(){
  const { results } = useSearchStore()
  useEffect(()=>{ document.title = 'Entravel — Search flights' }, [])
  return (
    <main className="page">
      <header className="header">
        <h1 className="brand">Entravel</h1>
      </header>
      <section className="hero" aria-labelledby="search-heading">
        <h2 id="search-heading" className="visually-hidden">Flight search</h2>
        <SearchBar />
      </section>
      <section aria-labelledby="results-heading" className="results-section">
        <h3 id="results-heading" className="visually-hidden">Search results</h3>
        <Results items={results} />
      </section>
      <footer className="footer">
        <small>© Entravel</small>
      </footer>
    </main>
  )
}
