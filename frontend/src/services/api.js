import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: (email, senha) => api.post('/auth/login', { email, senha }),
  registro: (dados) => api.post('/auth/registro', dados),
  getMe: () => api.get('/auth/me')
};

export const clienteService = {
  getAll: (params) => api.get('/clientes', { params }),
  getById: (id) => api.get(`/clientes/${id}`),
  create: (dados) => api.post('/clientes', dados),
  update: (id, dados) => api.put(`/clientes/${id}`, dados),
  delete: (id) => api.delete(`/clientes/${id}`)
};

export const veiculoService = {
  getAll: (params) => api.get('/veiculos', { params }),
  getById: (id) => api.get(`/veiculos/${id}`),
  create: (dados) => api.post('/veiculos', dados),
  update: (id, dados) => api.put(`/veiculos/${id}`, dados),
  delete: (id) => api.delete(`/veiculos/${id}`)
};

export const vendaService = {
  getAll: (params) => api.get('/vendas', { params }),
  getById: (id) => api.get(`/vendas/${id}`),
  create: (dados) => api.post('/vendas', dados),
  update: (id, dados) => api.put(`/vendas/${id}`, dados),
  delete: (id) => api.delete(`/vendas/${id}`)
};

export const testDriveService = {
  getAll: (params) => api.get('/testdrives', { params }),
  getById: (id) => api.get(`/testdrives/${id}`),
  create: (dados) => api.post('/testdrives', dados),
  update: (id, dados) => api.put(`/testdrives/${id}`, dados),
  delete: (id) => api.delete(`/testdrives/${id}`)
};

export const interacaoService = {
  getByCliente: (clienteId) => api.get(`/interacoes/cliente/${clienteId}`),
  create: (dados) => api.post('/interacoes', dados),
  update: (id, dados) => api.put(`/interacoes/${id}`, dados),
  delete: (id) => api.delete(`/interacoes/${id}`)
};

export const relatorioService = {
  getDashboard: () => api.get('/relatorios/dashboard'),
  getVendasPeriodo: (dataInicio, dataFim) => 
    api.get('/relatorios/vendas-periodo', { params: { dataInicio, dataFim } })
};

export default api;
