import mongoose from 'mongoose';

const playerSchema = new mongoose.Schema({
  name: String,
  walletAddress: { type: String, unique: true },
  gtBalance: Number
});

export default mongoose.model('Player', playerSchema);
