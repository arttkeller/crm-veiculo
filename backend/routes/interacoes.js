const express = require('express');
const router = express.Router();
const Interacao = require('../models/Interacao');
const Cliente = require('../models/Cliente');
const { proteger } = require('../middleware/auth');

router.use(proteger);

router.get('/cliente/:clienteId', async (req, res) => {
  try {
    const interacoes = await Interacao.find({ cliente: req.params.clienteId })
      .populate('usuario', 'nome email')
      .sort('-data');

    res.json({
      sucesso: true,
      quantidade: interacoes.length,
      interacoes
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar interações.', erro: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const interacao = await Interacao.create(req.body);

    await Cliente.findByIdAndUpdate(req.body.cliente, { 
      ultimoContato: new Date() 
    });

    const interacaoPopulada = await Interacao.findById(interacao._id)
      .populate('usuario', 'nome email')
      .populate('cliente', 'nome email');

    res.status(201).json({
      sucesso: true,
      interacao: interacaoPopulada
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar interação.', erro: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const interacao = await Interacao.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('usuario', 'nome email')
      .populate('cliente', 'nome email');

    if (!interacao) {
      return res.status(404).json({ mensagem: 'Interação não encontrada.' });
    }

    res.json({
      sucesso: true,
      interacao
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao atualizar interação.', erro: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const interacao = await Interacao.findByIdAndDelete(req.params.id);

    if (!interacao) {
      return res.status(404).json({ mensagem: 'Interação não encontrada.' });
    }

    res.json({
      sucesso: true,
      mensagem: 'Interação removida com sucesso.'
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao remover interação.', erro: error.message });
  }
});

module.exports = router;
