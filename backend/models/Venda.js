const mongoose = require('mongoose');

const vendaSchema = new mongoose.Schema({
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: true
  },
  veiculo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Veiculo',
    required: true
  },
  vendedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  valorVenda: {
    type: Number,
    required: true
  },
  valorEntrada: {
    type: Number,
    default: 0
  },
  formaPagamento: {
    type: String,
    enum: ['a_vista', 'financiamento', 'consorcio', 'misto'],
    required: true
  },
  financiamento: {
    banco: String,
    valorFinanciado: Number,
    numeroParcelas: Number,
    valorParcela: Number,
    taxaJuros: Number
  },
  veiculoTroca: {
    marca: String,
    modelo: String,
    ano: Number,
    valorAvaliacao: Number
  },
  status: {
    type: String,
    enum: ['em_negociacao', 'aprovado', 'aguardando_documentacao', 'finalizado', 'cancelado'],
    default: 'em_negociacao'
  },
  comissao: {
    percentual: Number,
    valor: Number
  },
  observacoes: String,
  dataVenda: {
    type: Date,
    default: Date.now
  },
  dataEntrega: Date
});

module.exports = mongoose.model('Venda', vendaSchema);
