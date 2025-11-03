const express = require('express');
const router = express.Router();
const Veiculo = require('../models/Veiculo');
const { proteger } = require('../middleware/auth');

router.use(proteger);

router.get('/', async (req, res) => {
  try {
    const { status, tipo, marca, modelo, precoMin, precoMax, anoMin, anoMax } = req.query;
    let filtro = {};

    if (status) filtro.status = status;
    if (tipo) filtro.tipo = tipo;
    if (marca) filtro.marca = { $regex: marca, $options: 'i' };
    if (modelo) filtro.modelo = { $regex: modelo, $options: 'i' };
    if (precoMin || precoMax) {
      filtro.preco = {};
      if (precoMin) filtro.preco.$gte = Number(precoMin);
      if (precoMax) filtro.preco.$lte = Number(precoMax);
    }
    if (anoMin || anoMax) {
      filtro.ano = {};
      if (anoMin) filtro.ano.$gte = Number(anoMin);
      if (anoMax) filtro.ano.$lte = Number(anoMax);
    }

    const veiculos = await Veiculo.find(filtro).sort('-dataEntrada');

    res.json({
      sucesso: true,
      quantidade: veiculos.length,
      veiculos
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar veículos.', erro: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const veiculo = await Veiculo.findById(req.params.id);

    if (!veiculo) {
      return res.status(404).json({ mensagem: 'Veículo não encontrado.' });
    }

    res.json({
      sucesso: true,
      veiculo
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar veículo.', erro: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const veiculo = await Veiculo.create(req.body);

    res.status(201).json({
      sucesso: true,
      veiculo
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar veículo.', erro: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const veiculo = await Veiculo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!veiculo) {
      return res.status(404).json({ mensagem: 'Veículo não encontrado.' });
    }

    res.json({
      sucesso: true,
      veiculo
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao atualizar veículo.', erro: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const veiculo = await Veiculo.findByIdAndDelete(req.params.id);

    if (!veiculo) {
      return res.status(404).json({ mensagem: 'Veículo não encontrado.' });
    }

    res.json({
      sucesso: true,
      mensagem: 'Veículo removido com sucesso.'
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao remover veículo.', erro: error.message });
  }
});

module.exports = router;
