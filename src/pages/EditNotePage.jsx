import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import NoteForm from '../components/NoteForm'

const apiUrl = import.meta.env.VITE_API_URL

const EditNotePage = () => {
  const { id } = useParams() // Obtenemos el ID de la URL
  const navigate = useNavigate()
  const [note, setNote] = useState(null)

  // 1. Cargar la nota actual al entrar en la página
  useEffect(() => {
    const getNote = async () => {
      try {
        const res = await axios.get(`${apiUrl}/api/notas/${id}`)
        console.log(res);
        setNote(res.data)
        
      } catch (error) {
        console.error("Error al obtener la nota:", error)
        toast.error("No se pudo cargar la nota")
      }
    }
    getNote()
  }, [id])

  // 2. Función para enviar los cambios (PUT)
  const handleUpdate = async (updatedNote) => {
    try {
      const res = await axios.put(`${apiUrl}/api/notas/${id}`, updatedNote)
      
      if (res.status === 200 || res.status === 204) {
        toast.success("Nota actualizada correctamente", {
          position: "bottom-center",
          theme: "colored"
        })
        navigate('/') // Redirigir al home tras editar
      }
    } catch (error) {
      console.error("Error al actualizar:", error)
      toast.error("Fallo al guardar los cambios")
    }
  }

  // Mientras carga la nota, mostramos un mensaje
  if (!note) return <div className="text-center mt-10">Cargando datos de la nota...</div>

  return (
    <div className='flex justify-center items-center'>
      <NoteForm 
        onSubmit={handleUpdate} 
        initialData={note} // Aquí le pasamos los datos que ya existen
      />
    </div>
  )
}

export default EditNotePage