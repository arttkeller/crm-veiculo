import React, { useEffect, useState } from 'react';
import { veiculoService } from '../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Veiculos = () => {
  const [veiculos, setVeiculos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    status: '',
    tipo: '',
    marca: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    carregarVeiculos();
  }, [filtros]);

  const carregarVeiculos = async () => {
    try {
      const response = await veiculoService.getAll(filtros);
      setVeiculos(response.data.veiculos);
    } catch (error) {
      toast.error('Erro ao carregar veículos');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir este veículo?')) {
      try {
        await veiculoService.delete(id);
        toast.success('Veículo excluído com sucesso');
        carregarVeiculos();
      } catch (error) {
        toast.error('Erro ao excluir veículo');
      }
    }
  };

  if (loading) {
    return <div className="container">Carregando...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Veículos</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/veiculos/novo')}
        >
          Novo Veículo
        </button>
      </div>

      <div className="card">
        <div className="filters">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por marca..."
            value={filtros.marca}
            onChange={(e) => setFiltros({ ...filtros, marca: e.target.value })}
          />
          
          <select
            className="form-control"
            value={filtros.tipo}
            onChange={(e) => setFiltros({ ...filtros, tipo: e.target.value })}
          >
            <option value="">Todos os tipos</option>
            <option value="novo">Novo</option>
            <option value="seminovo">Seminovo</option>
            <option value="usado">Usado</option>
          </select>

          <select
            className="form-control"
            value={filtros.status}
            onChange={(e) => setFiltros({ ...filtros, status: e.target.value })}
          >
            <option value="">Todos os status</option>
            <option value="disponivel">Disponível</option>
            <option value="reservado">Reservado</option>
            <option value="vendido">Vendido</option>
            <option value="manutencao">Manutenção</option>
          </select>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Marca/Modelo</th>
              <th>Ano</th>
              <th>Tipo</th>
              <th>Preço</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {veiculos.map((veiculo) => (
              <tr key={veiculo._id}>
                <td>{veiculo.marca} {veiculo.modelo}</td>
                <td>{veiculo.ano}/{veiculo.anoModelo}</td>
                <td>
                  <span className={`badge badge-${getTipoColor(veiculo.tipo)}`}>
                    {veiculo.tipo}
                  </span>
                </td>
                <td>R$ {veiculo.preco.toLocaleString('pt-BR')}</td>
                <td>
                  <span className={`badge badge-${getStatusColor(veiculo.status)}`}>
                    {veiculo.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-primary"
                    onClick={() => navigate(`/veiculos/${veiculo._id}`)}
                  >
                    Ver
                  </button>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDelete(veiculo._id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {veiculos.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px' }}>
            Nenhum veículo encontrado
          </p>
        )}
      </div>
    </div>
  );
};

const getTipoColor = (tipo) => {
  const colors = {
    novo: 'success',
    seminovo: 'info',
    usado: 'warning'
  };
  return colors[tipo] || 'info';
};

const getStatusColor = (status) => {
  const colors = {
    disponivel: 'success',
    reservado: 'warning',
    vendido: 'danger',
    manutencao: 'info'
  };
  return colors[status] || 'info';
};

export default Veiculos;
