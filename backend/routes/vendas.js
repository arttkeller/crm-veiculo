const express = require('express');
const router = express.Router();
const Venda = require('../models/Venda');
const Veiculo = require('../models/Veiculo');
const Cliente = require('../models/Cliente');
const { proteger } = require('../middleware/auth');

router.use(proteger);

router.get('/', async (req, res) => {
  try {
    const { status, vendedor, dataInicio, dataFim } = req.query;
    let filtro = {};

    if (status) filtro.status = status;
    if (vendedor) filtro.vendedor = vendedor;
    if (dataInicio || dataFim) {
      filtro.dataVenda = {};
      if (dataInicio) filtro.dataVenda.$gte = new Date(dataInicio);
      if (dataFim) filtro.dataVenda.$lte = new Date(dataFim);
    }

    const vendas = await Venda.find(filtro)
      .populate('cliente', 'nome email telefone')
      .populate('veiculo', 'marca modelo ano preco')
      .populate('vendedor', 'nome email')
      .sort('-dataVenda');

    res.json({
      sucesso: true,
      quantidade: vendas.length,
      vendas
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar vendas.', erro: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const venda = await Venda.findById(req.params.id)
      .populate('cliente')
      .populate('veiculo')
      .populate('vendedor', 'nome email');

    if (!venda) {
      return res.status(404).json({ mensagem: 'Venda não encontrada.' });
    }

    res.json({
      sucesso: true,
      venda
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar venda.', erro: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const venda = await Venda.create(req.body);

    await Veiculo.findByIdAndUpdate(req.body.veiculo, { status: 'vendido' });
    await Cliente.findByIdAndUpdate(req.body.cliente, { status: 'cliente' });

    const vendaPopulada = await Venda.findById(venda._id)
      .populate('cliente')
      .populate('veiculo')
      .populate('vendedor', 'nome email');

    res.status(201).json({
      sucesso: true,
      venda: vendaPopulada
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar venda.', erro: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const venda = await Venda.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('cliente')
      .populate('veiculo')
      .populate('vendedor', 'nome email');

    if (!venda) {
      return res.status(404).json({ mensagem: 'Venda não encontrada.' });
    }

    res.json({
      sucesso: true,
      venda
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao atualizar venda.', erro: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const venda = await Venda.findByIdAndDelete(req.params.id);

    if (!venda) {
      return res.status(404).json({ mensagem: 'Venda não encontrada.' });
    }

    res.json({
      sucesso: true,
      mensagem: 'Venda removida com sucesso.'
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao remover venda.', erro: error.message });
  }
});

module.exports = router;
