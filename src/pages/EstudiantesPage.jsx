import React, { useState } from 'react';
import Layout from '../components/Layout';
import EstudianteForm from '../components/EstudianteForm';
import DataTable from '../components/DataTable';
import { useEstudiantes } from '../hooks/useData';

const EstudiantesPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingEstudiante, setEditingEstudiante] = useState(null);
  const { estudiantes, loading, createEstudiante, updateEstudiante, deleteEstudiante } = useEstudiantes();

  const handleCreate = async (data) => {
    const result = await createEstudiante(data);
    if (result.success) {
      setShowForm(false);
    }
  };

  const handleEdit = async (data) => {
    const result = await updateEstudiante(editingEstudiante.cedula, data);
    if (result.success) {
      setEditingEstudiante(null);
      setShowForm(false);
    }
  };

  const handleDelete = async (estudiante) => {
    if (window.confirm(`¿Estás seguro de eliminar a ${estudiante.nombre} ${estudiante.apellido}?`)) {
      await deleteEstudiante(estudiante.cedula);
    }
  };

  const handleEditClick = (estudiante) => {
    setEditingEstudiante(estudiante);
    setShowForm(true);
  };

  const columns = [
    { key: 'cedula', title: 'Cédula' },
    { key: 'nombre', title: 'Nombre' },
    { key: 'apellido', title: 'Apellido' },
    { key: 'email', title: 'Email' },
    { key: 'ciudad', title: 'Ciudad' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {showForm && (
          <EstudianteForm 
            onSubmit={editingEstudiante ? handleEdit : handleCreate} 
            loading={loading}
            initialData={editingEstudiante}
          />
        )}
        
        <DataTable
          title="Gestión de Estudiantes"
          columns={columns}
          data={estudiantes}
          onAdd={() => {
            setEditingEstudiante(null);
            setShowForm(!showForm);
          }}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      </div>
    </Layout>
  );
};

export default EstudiantesPage;
