const express = require('express');
const router = express.Router();
const Venda = require('../models/Venda');
const Cliente = require('../models/Cliente');
const Veiculo = require('../models/Veiculo');
const TestDrive = require('../models/TestDrive');
const { proteger, autorizarRoles } = require('../middleware/auth');

router.use(proteger);

router.get('/dashboard', async (req, res) => {
  try {
    const hoje = new Date();
    const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    const fimMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);

    const totalClientes = await Cliente.countDocuments();
    const novosClientesMes = await Cliente.countDocuments({
      dataCriacao: { $gte: inicioMes, $lte: fimMes }
    });

    const totalVeiculos = await Veiculo.countDocuments();
    const veiculosDisponiveis = await Veiculo.countDocuments({ status: 'disponivel' });

    const vendasMes = await Venda.find({
      dataVenda: { $gte: inicioMes, $lte: fimMes },
      status: { $in: ['aprovado', 'finalizado'] }
    });

    const totalVendasMes = vendasMes.length;
    const receitaMes = vendasMes.reduce((acc, venda) => acc + venda.valorVenda, 0);

    const testDrivesAgendados = await TestDrive.countDocuments({
      status: { $in: ['agendado', 'confirmado'] },
      dataAgendada: { $gte: hoje }
    });

    const clientesPorStatus = await Cliente.aggregate([
      { $group: { _id: '$status', total: { $sum: 1 } } }
    ]);

    const vendasPorVendedor = await Venda.aggregate([
      {
        $match: {
          dataVenda: { $gte: inicioMes, $lte: fimMes },
          status: { $in: ['aprovado', 'finalizado'] }
        }
      },
      {
        $group: {
          _id: '$vendedor',
          totalVendas: { $sum: 1 },
          totalReceita: { $sum: '$valorVenda' }
        }
      },
      {
        $lookup: {
          from: 'usuarios',
          localField: '_id',
          foreignField: '_id',
          as: 'vendedor'
        }
      },
      { $unwind: '$vendedor' },
      {
        $project: {
          nome: '$vendedor.nome',
          totalVendas: 1,
          totalReceita: 1
        }
      },
      { $sort: { totalVendas: -1 } }
    ]);

    res.json({
      sucesso: true,
      dashboard: {
        clientes: {
          total: totalClientes,
          novosMes: novosClientesMes,
          porStatus: clientesPorStatus
        },
        veiculos: {
          total: totalVeiculos,
          disponiveis: veiculosDisponiveis
        },
        vendas: {
          totalMes: totalVendasMes,
          receitaMes: receitaMes,
          porVendedor: vendasPorVendedor
        },
        testDrives: {
          agendados: testDrivesAgendados
        }
      }
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar dados do dashboard.', erro: error.message });
  }
});

router.get('/vendas-periodo', async (req, res) => {
  try {
    const { dataInicio, dataFim } = req.query;

    if (!dataInicio || !dataFim) {
      return res.status(400).json({ mensagem: 'Informe dataInicio e dataFim.' });
    }

    const vendas = await Venda.aggregate([
      {
        $match: {
          dataVenda: { 
            $gte: new Date(dataInicio), 
            $lte: new Date(dataFim) 
          },
          status: { $in: ['aprovado', 'finalizado'] }
        }
      },
      {
        $group: {
          _id: {
            ano: { $year: '$dataVenda' },
            mes: { $month: '$dataVenda' }
          },
          totalVendas: { $sum: 1 },
          totalReceita: { $sum: '$valorVenda' }
        }
      },
      { $sort: { '_id.ano': 1, '_id.mes': 1 } }
    ]);

    res.json({
      sucesso: true,
      vendas
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar vendas por período.', erro: error.message });
  }
});

module.exports = router;
