const express = require('express');
const router = express.Router();
const TestDrive = require('../models/TestDrive');
const { proteger } = require('../middleware/auth');

router.use(proteger);

router.get('/', async (req, res) => {
  try {
    const { status, vendedor, dataInicio, dataFim } = req.query;
    let filtro = {};

    if (status) filtro.status = status;
    if (vendedor) filtro.vendedor = vendedor;
    if (dataInicio || dataFim) {
      filtro.dataAgendada = {};
      if (dataInicio) filtro.dataAgendada.$gte = new Date(dataInicio);
      if (dataFim) filtro.dataAgendada.$lte = new Date(dataFim);
    }

    const testDrives = await TestDrive.find(filtro)
      .populate('cliente', 'nome email telefone')
      .populate('veiculo', 'marca modelo ano')
      .populate('vendedor', 'nome email')
      .sort('dataAgendada');

    res.json({
      sucesso: true,
      quantidade: testDrives.length,
      testDrives
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar test drives.', erro: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const testDrive = await TestDrive.findById(req.params.id)
      .populate('cliente')
      .populate('veiculo')
      .populate('vendedor', 'nome email');

    if (!testDrive) {
      return res.status(404).json({ mensagem: 'Test drive não encontrado.' });
    }

    res.json({
      sucesso: true,
      testDrive
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar test drive.', erro: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const testDrive = await TestDrive.create(req.body);

    const testDrivePopulado = await TestDrive.findById(testDrive._id)
      .populate('cliente')
      .populate('veiculo')
      .populate('vendedor', 'nome email');

    res.status(201).json({
      sucesso: true,
      testDrive: testDrivePopulado
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar test drive.', erro: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const testDrive = await TestDrive.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('cliente')
      .populate('veiculo')
      .populate('vendedor', 'nome email');

    if (!testDrive) {
      return res.status(404).json({ mensagem: 'Test drive não encontrado.' });
    }

    res.json({
      sucesso: true,
      testDrive
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao atualizar test drive.', erro: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const testDrive = await TestDrive.findByIdAndDelete(req.params.id);

    if (!testDrive) {
      return res.status(404).json({ mensagem: 'Test drive não encontrado.' });
    }

    res.json({
      sucesso: true,
      mensagem: 'Test drive removido com sucesso.'
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao remover test drive.', erro: error.message });
  }
});

module.exports = router;
