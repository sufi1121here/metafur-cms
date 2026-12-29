import { Router } from 'express';
import { isValidPhoneNumber } from 'libphonenumber-js';
import Lead from '../models/Lead.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// Public: submit contact form lead
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, brandName, service, email, phone, message } =
      req.body;

    if (!firstName || !brandName || !service || !email || !phone || !message) {
      return res.status(400).json({ error: 'All required fields must be filled' });
    }

    if (!isValidPhoneNumber(phone)) {
      return res.status(400).json({ error: 'Please enter a valid international phone number' });
    }

    const lead = await Lead.create({
      firstName,
      lastName: lastName || '',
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
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
