import React, { useEffect, useState } from 'react';
import { clienteService } from '../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Clientes = () => {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    status: '',
    busca: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    carregarClientes();
  }, [filtros]);

  const carregarClientes = async () => {
    try {
      const response = await clienteService.getAll(filtros);
      setClientes(response.data.clientes);
    } catch (error) {
      toast.error('Erro ao carregar clientes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir este cliente?')) {
      try {
        await clienteService.delete(id);
        toast.success('Cliente excluído com sucesso');
        carregarClientes();
      } catch (error) {
        toast.error('Erro ao excluir cliente');
      }
    }
  };

  if (loading) {
    return <div className="container">Carregando...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Clientes</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/clientes/novo')}
        >
          Novo Cliente
        </button>
      </div>

      <div className="card">
        <div className="filters">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nome, email ou telefone..."
            value={filtros.busca}
            onChange={(e) => setFiltros({ ...filtros, busca: e.target.value })}
          />
          
          <select
            className="form-control"
            value={filtros.status}
            onChange={(e) => setFiltros({ ...filtros, status: e.target.value })}
          >
            <option value="">Todos os status</option>
            <option value="lead">Lead</option>
            <option value="prospecto">Prospecto</option>
            <option value="cliente">Cliente</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>Status</th>
              <th>Origem</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente._id}>
                <td>{cliente.nome}</td>
                <td>{cliente.email}</td>
                <td>{cliente.telefone}</td>
                <td>
                  <span className={`badge badge-${getStatusColor(cliente.status)}`}>
                    {cliente.status}
                  </span>
                </td>
                <td>{cliente.origem}</td>
                <td>
                  <button 
                    className="btn btn-primary"
                    onClick={() => navigate(`/clientes/${cliente._id}`)}
                  >
                    Ver
                  </button>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDelete(cliente._id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {clientes.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px' }}>
            Nenhum cliente encontrado
          </p>
        )}
      </div>
    </div>
  );
};

const getStatusColor = (status) => {
  const colors = {
    lead: 'info',
    prospecto: 'warning',
    cliente: 'success',
    inativo: 'danger'
  };
  return colors[status] || 'info';
};

export default Clientes;
