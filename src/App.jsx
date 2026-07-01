import { useState, useMemo } from 'react'
import './App.css'
import NotePage from './component/NotePage'
import UseNotes from './component/Data'
import { v4 } from 'uuid'

function App() {
  const [Note, SetNote] = useState(UseNotes)

  function delNotes(id){
     SetNote(Note.filter((note) => note.id !== id))
  }

function addNotes(){
  SetNote([{ ...UseNotes[0], id: v4() }, ...Note])
}

  const mappedNotes = useMemo(() => {
    return Note.map((note)=> (
      <NotePage 
        key={note.id} 
        id={note.id} 
        title={note.title} 
        text={note.text} 
        isimp={note.isimp}
        ondel = {delNotes}
      />
    ))
  }, [Note])

  return (
    <>
    <div>
      <header>
        <button onClick={addNotes}>Добавить заметку</button>
      </header>
    </div>
    <h1>Веб-Апп Для заметок</h1>
    {mappedNotes}
    </>
  )
}

export default App
