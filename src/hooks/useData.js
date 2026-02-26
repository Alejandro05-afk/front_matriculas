import { useState, useEffect } from 'react';
import { api } from '../helpers/api';
import toast from 'react-hot-toast';

export const useEstudiantes = () => {
  const [estudiantes, setEstudiantes] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadEstudiantes = async () => {
    setLoading(true);
    try {
      const data = await api.getEstudiantes();
      setEstudiantes(data.estudiantes || data || []);
    } catch (error) {
      console.error(error);
      toast.error('Error al cargar estudiantes');
      setEstudiantes([]);
    } finally {
      setLoading(false);
    }
  };

  const createEstudiante = async (estudianteData) => {
    setLoading(true);
    try {
      await api.createEstudiante(estudianteData);
      toast.success('Estudiante creado exitosamente');
      await loadEstudiantes();
      return { success: true };
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al crear estudiante');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const updateEstudiante = async (cedula, estudianteData) => {
    setLoading(true);
    try {
      await api.updateEstudiante(cedula, estudianteData);
      toast.success('Estudiante actualizado exitosamente');
      await loadEstudiantes();
      return { success: true };
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al actualizar estudiante');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const deleteEstudiante = async (cedula) => {
    setLoading(true);
    try {
      await api.deleteEstudiante(cedula);
      toast.success('Estudiante eliminado exitosamente');
      await loadEstudiantes();
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al eliminar estudiante');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEstudiantes();
  }, []);

  return { estudiantes, loading, loadEstudiantes, createEstudiante, updateEstudiante, deleteEstudiante };
};

export const useMaterias = () => {
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadMaterias = async () => {
    setLoading(true);
    try {
      const data = await api.getMaterias();
      setMaterias(data.materias || data || []);
    } catch (error) {
      console.error(error);
      toast.error('Error al cargar materias');
      setMaterias([]);
    } finally {
      setLoading(false);
    }
  };

  const createMateria = async (materiaData) => {
    setLoading(true);
    try {
      await api.createMateria(materiaData);
      toast.success('Materia creada exitosamente');
      await loadMaterias();
      return { success: true };
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al crear materia');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const updateMateria = async (id, materiaData) => {
    setLoading(true);
    try {
      await api.updateMateria(id, materiaData);
      toast.success('Materia actualizada exitosamente');
      await loadMaterias();
      return { success: true };
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al actualizar materia');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const deleteMateria = async (id) => {
    setLoading(true);
    try {
      await api.deleteMateria(id);
      toast.success('Materia eliminada exitosamente');
      await loadMaterias();
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al eliminar materia');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMaterias();
  }, []);

  return { materias, loading, loadMaterias, createMateria, updateMateria, deleteMateria };
};

export const useMatriculas = () => {
  const [matriculas, setMatriculas] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadMatriculas = async () => {
    setLoading(true);
    try {
      const data = await api.getMatriculas();
      setMatriculas(data.matriculas || data || []);
    } catch (error) {
      console.error(error);
      toast.error('Error al cargar matrículas');
      setMatriculas([]);
    } finally {
      setLoading(false);
    }
  };

  const createMatricula = async (matriculaData) => {
    setLoading(true);
    try {
      await api.createMatricula(matriculaData);
      toast.success('Matrícula creada exitosamente');
      await loadMatriculas();
      return { success: true };
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al crear matrícula');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const updateMatricula = async (codigo, matriculaData) => {
    setLoading(true);
    try {
      await api.updateMatricula(codigo, matriculaData);
      toast.success('Matrícula actualizada exitosamente');
      await loadMatriculas();
      return { success: true };
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al actualizar matrícula');
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const deleteMatricula = async (codigo) => {
    setLoading(true);
    try {
      await api.deleteMatricula(codigo);
      toast.success('Matrícula eliminada exitosamente');
      await loadMatriculas();
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al eliminar matrícula');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMatriculas();
  }, []);

  return { matriculas, loading, loadMatriculas, createMatricula, updateMatricula, deleteMatricula };
};
