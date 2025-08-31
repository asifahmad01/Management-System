// backEnd/routes/menuRoute.js
import { Router } from 'express';
import Menu from '../model/Menu.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const saved = await new Menu(req.body).save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ err: 'Internal Server error' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const data = await Menu.find();
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/:tasteType', async (req, res) => {
  try {
    const tasteType = req.params.tasteType;
    if (!['spicy', 'sweet', 'sour'].includes(tasteType)) {
      return res.status(400).json({ error: 'Invalid taste type' });
    }
    const list = await Menu.find({ taste: tasteType });
    res.status(200).json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await Menu.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Menu not found' });
    res.status(200).json(updated);
  } catch (err) {
    console.error('Server Error', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Menu.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Menu not Found' });
    res.status(200).json({ message: 'Menu Deleted' });
  } catch (err) {
    console.error('Server Error', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
