import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { requireAdmin } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

const router = Router();
const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many login attempts. Please wait 15 minutes and try again.',
});

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    const identifier = String(email || '').trim().toLowerCase();
    if (!identifier || !password || typeof password !== 'string') {
      return res
        .status(400)
        .json({ error: 'Username/email and password are required' });
    }

    // Allow login via either email or exact admin username (regex-escaped)
    const user = await User.findOne({
      $or: [
        { email: identifier },
        { name: new RegExp(`^${escapeRegex(identifier)}$`, 'i') },
      ],
    });

    if (!user || user.role !== 'admin') {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/me', requireAdmin, async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash').lean();
  res.json({ user: user || req.user });
});

// Admin settings: update name, email, and/or password
router.put('/settings', requireAdmin, async (req, res) => {
  try {
    const { name, email, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'Admin user not found' });

    if (name && name.trim()) user.name = name.trim();
    if (email && email.trim()) user.email = email.trim().toLowerCase();
    if (newPassword && newPassword.trim()) {
      user.passwordHash = await bcrypt.hash(newPassword.trim(), 10);
    }

    await user.save();

    return res.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
