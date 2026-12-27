const mongoose = require('mongoose');
const cafeteriaSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true, default: '' },
  location: { type: String, trim: true, default: '' },
  openingHours: { type: String, trim: true, default: '' },
  image: { type: String, trim: true, default: '' }
}, { timestamps: true });
module.exports = mongoose.model('Cafeteria', cafeteriaSchema);
