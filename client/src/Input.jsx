import { useState } from "react"



export default function Input({note, updateNote}) {
  const [isSaved, setIsSaved] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [value, setValue] = useState(note.text)

  function handleSave(e) {
    e.preventDefault()
    updateNote(note.id, {isSaved: true, text: note.text})
  }

    return(
        <div className="todo-global">
          <div className="todo-element">
            <form action="" className='formElement' onSubmit={handleSave}>
              <input type="text"
                placeholder='Введите текст'
                className='inputElement'
                defaultValue={note.text}
                disabled={note.isSaved}
                onChange={(e) => updateNote(note.id, {text: e.target.value})}
                />

              {!note.isSaved ? (<button 
              type="Submit"
              className='secondButtonElement' 
              onClick={handleSave}>
              Сохранить
              </button>) : (<input
              type="checkbox"
              onChange={(e) => {
                updateNote(note.id, {checked: e.target.checked})
              }}
              />) 
              }
            </form>
          </div>
        </div>
    )
}