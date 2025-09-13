import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Input from './Input'


function App() {
  const [notes, setNotes] = useState([])
  const [counter, setCounter] = useState(3295)

  function updateNotes(id, updateFields) {
    setNotes(notes.map(note => note.id === id ? {...note, ...updateFields} : note
      
      
    
    ))
  }
  
  

  function addNote() {
    
    setNotes([...notes, {id: counter, text: ""}])
    setCounter(counter + 1)
    
    
  }
  function deleteNote() {
    setNotes(notes.filter(note => !note.checked))
    
  }
  function editNote() {
    setNotes(notes.map(note => note.checked ? {...note, isSaved: false} : note))
  }

  return (
    <>
      <div className="global-container">
        <h1 className='title-element'>ToDoList</h1>

        <div className="buttons-global">
          <button className="buttonElement buttonBlue" onClick={addNote}>Добавить заметку</button>
          <button className="buttonElement buttonYellow" onClick={editNote}>Редактировать</button>
          <button className="buttonElement buttonRed" onClick={deleteNote}>Удалить заметку</button>
        </div>

         
      <div>
        {notes.map(note => (
          <Input key={note.id} note={note} updateNote={updateNotes}/>
        )
        
        )
        }
      </div>
      </div>
      
    </>
  )
}

export default App
