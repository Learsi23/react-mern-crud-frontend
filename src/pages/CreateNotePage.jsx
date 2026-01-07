import NoteForm from '../components/NoteForm'
import axios from 'axios'
import { toast } from 'react-toastify' 
import { useNavigate } from 'react-router-dom'

const apiUrl = import.meta.env.VITE_API_URL

const CreateNotePage = () => {
   const navigate = useNavigate()


  const handleCreate = async (note) => {
    try {
      // 1. Enviamos la petición y esperamos la respuesta
      const res = await axios.post(`${apiUrl}/api/notas`, note)

      // 2. Axios solo entra aquí si el status es 2xx. 
      // Verificamos si es 201 (Created)
      if (res.status === 201) {
        toast.success("Nota creada correctamente", {
          position: "bottom-center",
          autoClose: 4000,
          theme: "colored"
        })
      }

    } catch (error) {
      // 3. Si hay un error 500, vendrá aquí.
      console.error("Error al crear:", error.response?.data || error.message)
      toast.error("Error del servidor al crear la nota")
    }
    navigate("/")
  }

  return (
    <div className='flex justify-center items-center'>
      <NoteForm 
        onSubmit={handleCreate} // Cambiado a onSubmit (con S mayúscula)
        initialData={{ title: "", content: "" }} // Cambiado nombre a initialData para ser claros
      />
    </div>
  )
}

export default CreateNotePage