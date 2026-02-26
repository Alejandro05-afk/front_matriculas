import React, { useState } from 'react';

const MateriaForm = ({ onSubmit, loading, initialData }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    descripcion: '',
    creditos: ''
  });

  // Cargar datos iniciales si estamos editando
  React.useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre || '',
        codigo: initialData.codigo || '',
        descripcion: initialData.descripcion || '',
        creditos: initialData.creditos || ''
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
    onSubmit(formData);
    setFormData({
      nombre: '',
      codigo: '',
      descripcion: '',
      creditos: ''
    });
  };

  return (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">
        {initialData ? 'Editar Materia' : 'Crear Nueva Materia'}
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          name="codigo"
          placeholder="Código"
          value={formData.codigo}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="number"
          name="creditos"
          placeholder="Créditos"
          value={formData.creditos}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={formData.descripcion}
          onChange={handleChange}
          className="col-span-2 px-4 py-2 border rounded-lg"
          rows="3"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="col-span-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Guardando...' : (initialData ? 'Actualizar Materia' : 'Guardar Materia')}
        </button>
      </form>
    </div>
  );
};

export default MateriaForm;
