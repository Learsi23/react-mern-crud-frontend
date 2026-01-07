import { useEffect, useState } from "react"

const NoteForm = ({ onSubmit, initialData }) => {
  const [note, setNote] = useState(initialData)

  useEffect(() => {
    setNote(initialData)
  }, [initialData])

  const handleChange = (e) => {
    // Esto vincula el "name" del input con el estado
    setNote({ ...note, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(note) // Enviamos el objeto {title, content}
  }

  return (
    <form onSubmit={handleSubmit} className='bg-base-300 w-full rounded-lg max-w-6xl mx-auto p-10 mt-12'>
      <input 
        className='block w-full mb-8 input lg:input-lg focus:outline-blue-200 border-0'
        placeholder='Título'
        type='text'
        id='title'
        name='title' // Debe coincidir con el campo de la DB
        value={note.title}
        onChange={handleChange}
        required 
      />
      
      <textarea 
        className='block w-full mb-8 resize-y input lg:input-lg focus:outline-blue-200 border-0'
        name="content"  // ANTES DECÍA "description", ESTO ERA EL ERROR 500
        id="content" 
        value={note.content} 
        onChange={handleChange} 
        placeholder='Contenido de la nota...' 
        required>
      </textarea>

      <button className="btn btn-soft btn-primary">Guardar Nota</button>
    </form>
  )
}

export default NoteForm