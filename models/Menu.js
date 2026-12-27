const mongoose = require('mongoose');
const menuSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, trim: true, default: 'Other' },
  description: { type: String, trim: true, default: '' },
  price: { type: Number, required: true, min: 0 },
  cafeteria: { type: mongoose.Schema.Types.ObjectId, ref: 'Cafeteria', required: true }
}, { timestamps: true });
module.exports = mongoose.model('Menu', menuSchema);
