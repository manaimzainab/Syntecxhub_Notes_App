import { useState, useEffect } from 'react'
import './index.css' 

function App() {
  // Loads your notes from local storage when the app opens
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes')
    return savedNotes ? JSON.parse(savedNotes) : []
  })

  // Saves your notes to local storage automatically when you type or delete
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  // Creates a new note wrapper
  const createNewNote = () => {
    const newNote = {
      id: Date.now(), 
      text: ''
    }
    setNotes([...notes, newNote])
  }

  // Updates the text data inside a note
  const updateNoteText = (id, newText) => {
    const updatedNotes = notes.map(note => {
      if (note.id === id) {
        return { ...note, text: newText }
      }
      return note
    })
    setNotes(updatedNotes)
  }

  // Deletes a note
  const deleteNote = (id) => {
    const filteredNotes = notes.filter(note => note.id !== id)
    setNotes(filteredNotes)
  }

  // Handles line breaks smoothly when hitting Enter
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      document.execCommand('insertLineBreak')
      event.preventDefault()
    }
  }

  return (
    <div className="container" onKeyDown={handleKeyDown}>
      <h1>
        <img src="/notes_img.png" alt="Notes" /> Notes
      </h1>
      
      <button className="btn" onClick={createNewNote}>
        <img src="/edit.png" alt="Create" /> Create Notes
      </button>

      <div className="notes-container">
        {notes.map((note) => (
          <div 
            key={note.id} 
            className="input-box"
            contentEditable="true"
            suppressContentEditableWarning={true}
            onKeyUp={(e) => updateNoteText(note.id, e.currentTarget.innerText)}
          >
            {note.text}
            <img 
              src="/delete.png" 
              alt="Delete" 
              contentEditable="false" 
              onClick={(e) => {
                e.stopPropagation() 
                deleteNote(note.id)
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default App