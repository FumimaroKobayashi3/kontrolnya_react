import { useState } from 'react'
import './App.css'
import NotePage from './component/NotePage'
import UseNotes from './component/Data'
function App() {
  const mappedNotes = UseNotes.map((note)=> (
  <NotePage 
      key={note.id} 
      id={note.id} 
      title={note.title} 
      text={note.text} 
    />
  ))
  return (
    <>
    <div>
      <header>
        <button>Добавить заметку</button>
      </header>
    </div>
    <h1>Веб-Апп Для заметок</h1>
    {mappedNotes}
    </>
  )
}

export default App
