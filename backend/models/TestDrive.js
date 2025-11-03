const mongoose = require('mongoose');

const testDriveSchema = new mongoose.Schema({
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
  dataAgendada: {
    type: Date,
    required: true
  },
  horario: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['agendado', 'confirmado', 'realizado', 'cancelado', 'nao_compareceu'],
    default: 'agendado'
  },
  feedback: {
    interesseCompra: {
      type: String,
      enum: ['alto', 'medio', 'baixo']
    },
    comentarios: String,
    avaliacaoVeiculo: Number
  },
  observacoes: String,
  dataCriacao: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TestDrive', testDriveSchema);
