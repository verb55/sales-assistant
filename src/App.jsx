import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="container">
      <header>
        <h1>Sales Assistant 🤖</h1>
        <p>Witaj w swoim asystencie sprzedaży. Jak mogę Ci dzisiaj pomóc?</p>
      </header>
      
      <main>
        <div className="card">
          <button onClick={() => alert('Analiza rozpoczęta!')}>
            Uruchom analizę sprzedaży
          </button>
        </div>
      </main>
    </div>
  )
}

export default App