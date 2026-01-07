import CardNote from '../components/CardNote';
import axios from 'axios';
import { useEffect, useState } from 'react';
const apiUrl = import.meta.env.VITE_API_URL;

const HomePage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Función para cargar las notas del backend
  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${apiUrl}/api/notas`);
      setNotes(res.data);
    } catch (error) {
      console.error('Error al cargar las notas:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar notas al montar el componente
  useEffect(() => {
    fetchNotes();
  }, []);

  // ✅ Opción 2: Eliminar la nota del estado localmente (sin recargar desde el backend)
  const handleDeleteSuccess = (deletedId) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note._id !== deletedId));
  };

  if (loading) return <span>Cargando...</span>;

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 mt-16 xl:grid-cols-[repeat(auto-fit,minmax(350px,1fr))]">
      {notes.map((note) => (
        <CardNote
          key={note._id}
          title={note.title}
          content={note.content}
          id={note._id}
          createdAt={note.createdAt}
          onDeleteSuccess={handleDeleteSuccess}
        />
      ))}
    </div>
  );
};

export default HomePage;