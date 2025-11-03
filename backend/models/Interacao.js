const mongoose = require('mongoose');

const interacaoSchema = new mongoose.Schema({
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: true
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  tipo: {
    type: String,
    enum: ['ligacao', 'email', 'whatsapp', 'visita', 'reuniao', 'outro'],
    required: true
  },
  assunto: String,
  descricao: {
    type: String,
    required: true
  },
  resultado: {
    type: String,
    enum: ['positivo', 'neutro', 'negativo']
  },
  proximoContato: Date,
  data: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Interacao', interacaoSchema);
