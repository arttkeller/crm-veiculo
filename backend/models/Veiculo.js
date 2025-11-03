const mongoose = require('mongoose');

const veiculoSchema = new mongoose.Schema({
  marca: {
    type: String,
    required: true
  },
  modelo: {
    type: String,
    required: true
  },
  ano: {
    type: Number,
    required: true
  },
  anoModelo: {
    type: Number,
    required: true
  },
  cor: String,
  placa: {
    type: String,
    unique: true,
    sparse: true
  },
  chassi: {
    type: String,
    unique: true,
    sparse: true
  },
  quilometragem: {
    type: Number,
    default: 0
  },
  combustivel: {
    type: String,
    enum: ['gasolina', 'etanol', 'flex', 'diesel', 'eletrico', 'hibrido'],
    required: true
  },
  transmissao: {
    type: String,
    enum: ['manual', 'automatica', 'automatizada', 'cvt'],
    required: true
  },
  tipo: {
    type: String,
    enum: ['novo', 'seminovo', 'usado'],
    required: true
  },
  categoria: {
    type: String,
    enum: ['hatch', 'sedan', 'suv', 'pickup', 'van', 'esportivo', 'outro']
  },
  preco: {
    type: Number,
    required: true
  },
  precoCompra: Number,
  status: {
    type: String,
    enum: ['disponivel', 'reservado', 'vendido', 'manutencao'],
    default: 'disponivel'
  },
  fotos: [{
    type: String
  }],
  caracteristicas: [{
    type: String
  }],
  descricao: String,
  dataEntrada: {
    type: Date,
    default: Date.now
  },
  dataSaida: Date
});

module.exports = mongoose.model('Veiculo', veiculoSchema);
