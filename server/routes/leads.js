import { Router } from 'express';
import mongoose from 'mongoose';
import { isValidPhoneNumber } from 'libphonenumber-js';
import Lead from '../models/Lead.js';
import { requireAdmin } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

const router = Router();
const leadLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many submissions. Please try again in a few minutes.',
});
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Public: submit contact form lead
router.post('/', leadLimiter, async (req, res) => {
  try {
    const firstName = String(req.body.firstName || '').trim().slice(0, 120);
    const lastName = String(req.body.lastName || '').trim().slice(0, 120);
    const brandName = String(req.body.brandName || '').trim().slice(0, 150);
    const service = String(req.body.service || '').trim().slice(0, 120);
    const email = String(req.body.email || '').trim().toLowerCase().slice(0, 160);
    const phone = String(req.body.phone || '').trim().slice(0, 40);
    const message = String(req.body.message || '').trim().slice(0, 2000);

    if (!firstName || !brandName || !service || !email || !phone || !message) {
      return res.status(400).json({ error: 'All required fields must be filled' });
    }

    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address' });
    }

    if (!isValidPhoneNumber(phone)) {
      return res.status(400).json({ error: 'Please enter a valid international phone number' });
    }

    const lead = await Lead.create({
      firstName,
      lastName,
      brandName,
      service,
      email,
      phone,
      message,
    });

    return res.status(201).json(lead);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Admin only: list all leads
router.get('/', requireAdmin, async (_req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();
    return res.json(leads);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Admin only: update lead status
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid lead ID' });
    }
    const { status } = req.body;
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();

    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    return res.json(lead);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Admin only: delete lead
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid lead ID' });
    }
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
