import React, { useState } from 'react';

const EstudianteForm = ({ onSubmit, loading, initialData }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    cedula: '',
    fecha_nacimiento: '',
    ciudad: '',
    direccion: '',
    email: '',
    telefono: ''
  });

  // Cargar datos iniciales si estamos editando
  React.useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre || '',
        apellido: initialData.apellido || '',
        cedula: initialData.cedula || '',
        fecha_nacimiento: initialData.fecha_nacimiento || '',
        ciudad: initialData.ciudad || '',
        direccion: initialData.direccion || '',
        email: initialData.email || '',
        telefono: initialData.telefono || ''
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
    console.log('Datos del formulario:', formData);
    onSubmit(formData);
    setFormData({
      nombre: '',
      apellido: '',
      cedula: '',
      fecha_nacimiento: '',
      ciudad: '',
      direccion: '',
      email: '',
      telefono: ''
    });
  };

  return (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">
        {initialData ? 'Editar Estudiante' : 'Crear Nuevo Estudiante'}
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre (max 20)"
          value={formData.nombre}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="20"
          required
        />
        <input
          type="text"
          name="apellido"
          placeholder="Apellido (max 20)"
          value={formData.apellido}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="20"
          required
        />
        <input
          type="text"
          name="cedula"
          placeholder="Cédula (max 20)"
          value={formData.cedula}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="20"
          required
        />
        <input
          type="date"
          name="fecha_nacimiento"
          value={formData.fecha_nacimiento}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          name="ciudad"
          placeholder="Ciudad (max 20)"
          value={formData.ciudad}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="20"
          required
        />
        <input
          type="text"
          name="direccion"
          placeholder="Dirección (max 10)"
          value={formData.direccion}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="10"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="100"
          required
        />
        <input
          type="tel"
          name="telefono"
          placeholder="Teléfono (max 20)"
          value={formData.telefono}
          onChange={handleChange}
          className="px-4 py-2 border rounded-lg"
          maxLength="20"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="col-span-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Guardando...' : (initialData ? 'Actualizar Estudiante' : 'Guardar Estudiante')}
        </button>
      </form>
    </div>
  );
};

export default EstudianteForm;
