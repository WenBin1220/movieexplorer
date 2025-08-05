const mongoose = require('mongoose');
const movieSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  imdbID: String,
  title: String,
  year: String,
  poster: String,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Movie', movieSchema);
