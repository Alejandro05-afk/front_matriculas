const API_BASE_URL = 'http://localhost:3000/api/usuarios';

export const apiRequest = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  
  console.log('Token JWT:', token ? 'present' : 'missing');
  console.log('URL:', `${API_BASE_URL}${url}`);
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);
    const data = await response.json();
    
    console.log('Response status:', response.status);
    console.log('Response data:', data);
    
    if (!response.ok) {
      throw new Error(data.msg || 'Error en la petición');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
export const api = {
  // Estudiantes
  getEstudiantes: () => apiRequest('/estudiantes'),
  getEstudiante: (cedula) => apiRequest(`/estudiantes/${cedula}`),
  createEstudiante: (data) => apiRequest('/estudiantes', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateEstudiante: (cedula, data) => apiRequest(`/estudiantes/${cedula}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteEstudiante: (cedula) => apiRequest(`/estudiantes/${cedula}`, {
    method: 'DELETE'
  }),

  // Materias
  getMaterias: () => apiRequest('/materias'),
  getMateria: (id) => apiRequest(`/materias/${id}`),
  createMateria: (data) => apiRequest('/materias', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateMateria: (id, data) => apiRequest(`/materias/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteMateria: (id) => apiRequest(`/materias/${id}`, {
    method: 'DELETE'
  }),

  // Matrículas
  getMatriculas: () => apiRequest('/matriculas'),
  getMatricula: (codigo) => apiRequest(`/matriculas/${codigo}`),
  createMatricula: (data) => apiRequest('/matriculas', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateMatricula: (codigo, data) => apiRequest(`/matriculas/${codigo}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteMatricula: (codigo) => apiRequest(`/matriculas/${codigo}`, {
    method: 'DELETE'
  })
};
