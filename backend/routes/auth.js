const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const { proteger } = require('../middleware/auth');

const gerarToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

router.post('/registro', async (req, res) => {
  try {
    const { nome, email, senha, role, telefone } = req.body;

    const usuarioExiste = await Usuario.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ mensagem: 'Email já cadastrado.' });
    }

    const usuario = await Usuario.create({
      nome,
      email,
      senha,
      role,
      telefone
    });

    const token = gerarToken(usuario._id);

    res.status(201).json({
      sucesso: true,
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      }
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao criar usuário.', erro: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ mensagem: 'Por favor, forneça email e senha.' });
    }

    const usuario = await Usuario.findOne({ email }).select('+senha');

    if (!usuario || !(await usuario.compararSenha(senha))) {
      return res.status(401).json({ mensagem: 'Credenciais inválidas.' });
    }

    const token = gerarToken(usuario._id);

    res.json({
      sucesso: true,
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      }
    });
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao fazer login.', erro: error.message });
  }
});

router.get('/me', proteger, async (req, res) => {
  res.json({
    sucesso: true,
    usuario: req.usuario
  });
});

module.exports = router;
