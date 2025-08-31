// backEnd/routes/personRoutes.js
import { Router } from 'express';
import Person from '../model/person.js';
import { jwtAutMiddleware, generateToken } from '../jwt.js';

const router = Router();

// Signup -> { token, user }
router.post('/signup', async (req, res) => {
  try {
    const saved = await new Person(req.body).save();
    const token = generateToken({ id: saved.id, username: saved.username });
    res.status(201).json({
      token,
      user: {
        id: saved.id,
        name: saved.name,
        username: saved.username,
        email: saved.email,
        work: saved.work,
      },
    });
  } catch (err) {
    if (err && err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0] || 'field';
      return res.status(409).json({ error: `${field} already exists` });
    }
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Login -> { token, user }
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    const user = await Person.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid user name or password' });
    }
    const token = generateToken({ id: user.id, username: user.username });
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        work: user.work,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Profile (protected) -> { user }
router.get('/profile', jwtAutMiddleware, async (req, res) => {
  try {
    const user = await Person.findById(req.user.id).select('-password').lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// List all (protected)
router.get('/', jwtAutMiddleware, async (_req, res) => {
  try {
    const people = await Person.find().select('-password').lean();
    res.status(200).json(people);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Filter by work (public)
router.get('/:workType', async (req, res) => {
  try {
    const workType = req.params.workType;
    if (!['Chef', 'manager', 'waiter'].includes(workType)) {
      return res.status(400).json({ error: 'Invalid Work type' });
    }
    const people = await Person.find({ work: workType }).select('-password').lean();
    res.status(200).json(people);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Person.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).select('-password');
    if (!updated) return res.status(404).json({ error: 'Person Not Found' });
    res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Person Are not Found' });
    res.status(200).json({ message: 'Person Data Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
