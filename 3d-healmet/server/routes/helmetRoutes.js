import express from 'express';
import Helmet from '../models/Helmet.js';

const router = express.Router();

// GET all helmets
router.get('/', async (req, res) => {
  try {
    const helmets = await Helmet.find().sort({ createdAt: -1 });
    res.json(helmets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single helmet by ID
router.get('/:id', async (req, res) => {
  try {
    const helmet = await Helmet.findById(req.params.id);
    if (!helmet) {
      return res.status(404).json({ error: 'Helmet not found' });
    }
    res.json(helmet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new helmet
router.post('/', async (req, res) => {
  try {
    const helmet = new Helmet(req.body);
    const savedHelmet = await helmet.save();
    res.status(201).json(savedHelmet);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update helmet
router.put('/:id', async (req, res) => {
  try {
    const helmet = await Helmet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!helmet) {
      return res.status(404).json({ error: 'Helmet not found' });
    }
    res.json(helmet);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE helmet
router.delete('/:id', async (req, res) => {
  try {
    const helmet = await Helmet.findByIdAndDelete(req.params.id);
    if (!helmet) {
      return res.status(404).json({ error: 'Helmet not found' });
    }
    res.json({ message: 'Helmet deleted successfully', helmet });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;


