const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  telefone: {
    type: String,
    required: true
  },
  cpf: {
    type: String,
    unique: true,
    sparse: true
  },
  cnpj: {
    type: String,
    unique: true,
    sparse: true
  },
  tipoCliente: {
    type: String,
    enum: ['pessoa_fisica', 'pessoa_juridica'],
    default: 'pessoa_fisica'
  },
  endereco: {
    rua: String,
    numero: String,
    complemento: String,
    bairro: String,
    cidade: String,
    estado: String,
    cep: String
  },
  dataNascimento: Date,
  profissao: String,
  rendaMensal: Number,
  status: {
    type: String,
    enum: ['lead', 'prospecto', 'cliente', 'inativo'],
    default: 'lead'
  },
  origem: {
    type: String,
    enum: ['site', 'telefone', 'indicacao', 'walk-in', 'redes_sociais', 'outro'],
    default: 'outro'
  },
  interesses: [{
    type: String
  }],
  observacoes: String,
  vendedorResponsavel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  dataCriacao: {
    type: Date,
    default: Date.now
  },
  ultimoContato: Date
});

module.exports = mongoose.model('Cliente', clienteSchema);
