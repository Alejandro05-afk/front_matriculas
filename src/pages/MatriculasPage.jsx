import React, { useState } from 'react';
import Layout from '../components/Layout';
import MatriculaForm from '../components/MatriculaForm';
import DataTable from '../components/DataTable';
import { useMatriculas } from '../hooks/useData';

const MatriculasPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingMatricula, setEditingMatricula] = useState(null);
  const { matriculas, loading, createMatricula, updateMatricula, deleteMatricula } = useMatriculas();

  const handleCreate = async (data) => {
    const result = await createMatricula(data);
    if (result.success) {
      setShowForm(false);
    }
  };

  const handleEdit = async (data) => {
    const result = await updateMatricula(editingMatricula.codigo, data);
    if (result.success) {
      setEditingMatricula(null);
      setShowForm(false);
    }
  };

  const handleDelete = async (matricula) => {
    if (window.confirm(`¿Estás seguro de eliminar la matrícula ${matricula.codigo}?`)) {
      await deleteMatricula(matricula.codigo);
    }
  };

  const handleEditClick = (matricula) => {
    setEditingMatricula(matricula);
    setShowForm(true);
  };

  const columns = [
    { key: 'codigo', title: 'Código' },
    {
      key: 'estudiante',
      title: 'Estudiante',
      render: (row) => `${row.estudiante_nombre} ${row.estudiante_apellido}`
    },
    { key: 'materia_nombre', title: 'Materia' },
    { key: 'descripcion', title: 'Descripción' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {showForm && (
          <MatriculaForm 
            onSubmit={editingMatricula ? handleEdit : handleCreate} 
            loading={loading}
            initialData={editingMatricula}
          />
        )}
        
        <DataTable
          title="Gestión de Matrículas"
          columns={columns}
          data={matriculas}
          onAdd={() => {
            setEditingMatricula(null);
            setShowForm(!showForm);
          }}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      </div>
    </Layout>
  );
};

export default MatriculasPage;
