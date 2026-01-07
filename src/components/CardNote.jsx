import { SquarePen, Trash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { formatDate } from '../utils/formatDate'; // 👈 Importamos aquí para formatear

const apiUrl = import.meta.env.VITE_API_URL;

const CardNote = ({ title, content, id, createdAt, onDeleteSuccess }) => {
  const navigate = useNavigate();

  // Navegar a la página de edición
  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  // Borrar la nota (solo si el usuario confirma)
  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
      try {
        const res = await axios.delete(`${apiUrl}/api/notas/${id}`);

        // Aseguramos que la respuesta sea exitosa
        if (res.status === 200 || res.status === 204) {
          toast.success('Nota eliminada');
          // ✅ Llamamos a la función del padre y le pasamos el ID
          onDeleteSuccess(id);
        }
      } catch (error) {
        console.error('Error al borrar:', error);
        toast.error('No se pudo borrar la nota');
      }
    }
  };

  // Formateamos la fecha aquí, no en el padre
  const formattedDate = formatDate(createdAt);

  return (
    <div className="card bg-base-300 w-full shadow-sm">
      <div className="card-body">
        <h2 className="card-title text-accent font-bold lg:text-2xl">
          {title}
        </h2>
        <p className="text-amber-50">{content}</p>
        <div className="flex justify-between items-center mt-6">
          {/* Mostramos la fecha ya formateada */}
          <span className="text-xs opacity-50">{formattedDate}</span>
          <div className="flex gap-4">
            <SquarePen
              onClick={handleEdit}
              className="text-white cursor-pointer hover:text-accent transition-colors"
              aria-label="Editar nota"
            />
            <Trash
              onClick={handleDelete}
              className="text-red-400 cursor-pointer hover:text-red-600 transition-colors"
              aria-label="Eliminar nota"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardNote;