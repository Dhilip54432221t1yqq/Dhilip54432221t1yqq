import express from 'express';
import ColorCombination from '../models/ColorCombination.js';

const router = express.Router();

// GET all color combinations
router.get('/', async (req, res) => {
  try {
    const combinations = await ColorCombination.find().sort({ createdAt: -1 });
    res.json(combinations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single color combination by ID
router.get('/:id', async (req, res) => {
  try {
    const combination = await ColorCombination.findById(req.params.id);
    if (!combination) {
      return res.status(404).json({ error: 'Color combination not found' });
    }
    res.json(combination);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new color combination
router.post('/', async (req, res) => {
  try {
    const combination = new ColorCombination(req.body);
    const savedCombination = await combination.save();
    res.status(201).json(savedCombination);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update color combination
router.put('/:id', async (req, res) => {
  try {
    const combination = await ColorCombination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!combination) {
      return res.status(404).json({ error: 'Color combination not found' });
    }
    res.json(combination);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE color combination
router.delete('/:id', async (req, res) => {
  try {
    const combination = await ColorCombination.findByIdAndDelete(req.params.id);
    if (!combination) {
      return res.status(404).json({ error: 'Color combination not found' });
    }
    res.json({ message: 'Color combination deleted successfully', combination });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;


