import React, { useState } from 'react';
import { useEstudiantes, useMaterias } from '../hooks/useData';

const MatriculaForm = ({ onSubmit, loading, initialData }) => {
  const [formData, setFormData] = useState({
    codigo: '',
    descripcion: '',
    id_estudiante: '',
    id_materia: ''
  });

  const { estudiantes } = useEstudiantes();
  const { materias } = useMaterias();

  // Cargar datos iniciales si estamos editando
  React.useEffect(() => {
    if (initialData) {
      setFormData({
        codigo: initialData.codigo || '',
        descripcion: initialData.descripcion || '',
        id_estudiante: initialData.id_estudiante || '',
        id_materia: initialData.id_materia || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Datos del formulario de matrícula:', formData);
    
    // Convertir IDs y código a números
    const dataToSend = {
      ...formData,
      codigo: parseInt(formData.codigo),
      id_estudiante: parseInt(formData.id_estudiante),
      id_materia: parseInt(formData.id_materia)
    };
    
    console.log('Datos convertidos:', dataToSend);
    onSubmit(dataToSend);
    setFormData({
      codigo: '',
      descripcion: '',
      id_estudiante: '',
      id_materia: ''
    });
  };

  return (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">
        {initialData ? 'Editar Matrícula' : 'Crear Nueva Matrícula'}
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="codigo"
          placeholder="Código"
          value={formData.codigo}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={formData.descripcion}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          rows="3"
          required
        />
        <select
          name="id_estudiante"
          value={formData.id_estudiante}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        >
          <option value="">Seleccionar Estudiante</option>
          {estudiantes.map((est) => (
            <option key={est.id} value={est.id}>
              {est.nombre} {est.apellido} ({est.cedula})
            </option>
          ))}
        </select>
        <select
          name="id_materia"
          value={formData.id_materia}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        >
          <option value="">Seleccionar Materia</option>
          {materias.map((materia) => (
            <option key={materia.id} value={materia.id}>
              {materia.nombre} ({materia.codigo})
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading}
          className="col-span-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Guardando...' : (initialData ? 'Actualizar Matrícula' : 'Guardar Matrícula')}
        </button>
      </form>
    </div>
  );
};

export default MatriculaForm;
