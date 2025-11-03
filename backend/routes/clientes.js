const express = require('express');
const router = express.Router();
const Cliente = require('../models/Cliente');
const { proteger } = require('../middleware/auth');

router.use(proteger);

router.get('/', async (req, res) => {
  try {
    const { status, origem, vendedor, busca } = req.query;
    let filtro = {};

    if (status) filtro.status = status;
    if (origem) filtro.origem = origem;
    if (vendedor) filtro.vendedorResponsavel = vendedor;
    if (busca) {
      filtro.$or = [
        { nome: { $regex: busca, $options: 'i' } },
        { email: { $regex: busca, $options: 'i' } },
        { telefone: { $regex: busca, $options: 'i' } }
      ];
    }

    const clientes = await Cliente.find(filtro)
      .populate('vendedorResponsavel', 'nome email')
      .sort('-dataCriacao');

    res.json({
      sucesso: true,
      quantidade: clientes.length,
      clientes
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar clientes.', erro: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id)
      .populate('vendedorResponsavel', 'nome email');

    if (!cliente) {
      return res.status(404).json({ mensagem: 'Cliente não encontrado.' });
    }

    res.json({
      sucesso: true,
      cliente
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar cliente.', erro: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const cliente = await Cliente.create(req.body);

    res.status(201).json({
      sucesso: true,
      cliente
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar cliente.', erro: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const cliente = await Cliente.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!cliente) {
      return res.status(404).json({ mensagem: 'Cliente não encontrado.' });
    }

    res.json({
      sucesso: true,
      cliente
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao atualizar cliente.', erro: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const cliente = await Cliente.findByIdAndDelete(req.params.id);

    if (!cliente) {
      return res.status(404).json({ mensagem: 'Cliente não encontrado.' });
    }

    res.json({
      sucesso: true,
      mensagem: 'Cliente removido com sucesso.'
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao remover cliente.', erro: error.message });
  }
});

module.exports = router;
