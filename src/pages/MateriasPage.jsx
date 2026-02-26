import React, { useState } from 'react';
import Layout from '../components/Layout';
import MateriaForm from '../components/MateriaForm';
import DataTable from '../components/DataTable';
import { useMaterias } from '../hooks/useData';

const MateriasPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingMateria, setEditingMateria] = useState(null);
  const { materias, loading, createMateria, updateMateria, deleteMateria } = useMaterias();

  const handleCreate = async (data) => {
    const result = await createMateria(data);
    if (result.success) {
      setShowForm(false);
    }
  };

  const handleEdit = async (data) => {
    const result = await updateMateria(editingMateria.id, data);
    if (result.success) {
      setEditingMateria(null);
      setShowForm(false);
    }
  };

  const handleDelete = async (materia) => {
    if (window.confirm(`¿Estás seguro de eliminar la materia ${materia.nombre}?`)) {
      await deleteMateria(materia.id);
    }
  };

  const handleEditClick = (materia) => {
    setEditingMateria(materia);
    setShowForm(true);
  };

  const columns = [
    { key: 'codigo', title: 'Código' },
    { key: 'nombre', title: 'Nombre' },
    { key: 'creditos', title: 'Créditos' },
    { key: 'descripcion', title: 'Descripción' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {showForm && (
          <MateriaForm 
            onSubmit={editingMateria ? handleEdit : handleCreate} 
            loading={loading}
            initialData={editingMateria}
          />
        )}
        
        <DataTable
          title="Gestión de Materias"
          columns={columns}
          data={materias}
          onAdd={() => {
            setEditingMateria(null);
            setShowForm(!showForm);
          }}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      </div>
    </Layout>
  );
};

export default MateriasPage;
