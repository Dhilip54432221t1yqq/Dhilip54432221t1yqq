import mongoose from 'mongoose';

const colorCombinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  colors: {
    shell: {
      type: String,
      default: '#1a1a1a'
    },
    visor: {
      type: String,
      default: '#0088ff'
    },
    trim: {
      type: String,
      default: '#ff6600'
    },
    logo: {
      type: String,
      default: '#ffffff'
    }
  }
}, {
  timestamps: true
});

const ColorCombination = mongoose.model('ColorCombination', colorCombinationSchema);

export default ColorCombination;


