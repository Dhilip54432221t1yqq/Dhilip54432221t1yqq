import mongoose from 'mongoose';

const helmetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  modelPath: {
    type: String,
    required: true,
    trim: true
  },
  defaultColors: {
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

const Helmet = mongoose.model('Helmet', helmetSchema);

export default Helmet;


