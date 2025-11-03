import React, { useEffect, useState } from 'react';
import { relatorioService } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';
import './Dashboard.css';

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarDashboard();
  }, []);

  const carregarDashboard = async () => {
    try {
      const response = await relatorioService.getDashboard();
      setDashboard(response.data.dashboard);
    } catch (error) {
      toast.error('Erro ao carregar dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Carregando...</div>;
  }

  if (!dashboard) {
    return <div className="container">Erro ao carregar dados</div>;
  }

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div className="grid grid-4">
        <div className="card stat-card">
          <h3>Total de Clientes</h3>
          <p className="stat-number">{dashboard.clientes.total}</p>
          <span className="stat-label">Novos este mês: {dashboard.clientes.novosMes}</span>
        </div>

        <div className="card stat-card">
          <h3>Veículos Disponíveis</h3>
          <p className="stat-number">{dashboard.veiculos.disponiveis}</p>
          <span className="stat-label">Total: {dashboard.veiculos.total}</span>
        </div>

        <div className="card stat-card">
          <h3>Vendas do Mês</h3>
          <p className="stat-number">{dashboard.vendas.totalMes}</p>
          <span className="stat-label">
            Receita: R$ {dashboard.vendas.receitaMes.toLocaleString('pt-BR')}
          </span>
        </div>

        <div className="card stat-card">
          <h3>Test Drives Agendados</h3>
          <p className="stat-number">{dashboard.testDrives.agendados}</p>
          <span className="stat-label">Próximos</span>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3>Vendas por Vendedor</h3>
          {dashboard.vendas.porVendedor.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboard.vendas.porVendedor}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nome" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="totalVendas" fill="#8884d8" name="Vendas" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>Nenhuma venda registrada este mês</p>
          )}
        </div>

        <div className="card">
          <h3>Clientes por Status</h3>
          <div className="status-list">
            {dashboard.clientes.porStatus.map((item) => (
              <div key={item._id} className="status-item">
                <span className={`badge badge-${getStatusColor(item._id)}`}>
                  {item._id}
                </span>
                <span className="status-count">{item.total}</span>
              </div>
            ))}
          </div>
        </div>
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

export default Dashboard;
