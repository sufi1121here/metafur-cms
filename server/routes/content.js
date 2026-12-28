import { Router } from 'express';
import SiteContent from '../models/SiteContent.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// Public: fetch full CMS content
router.get('/', async (_req, res) => {
  try {
    const doc = await SiteContent.findOne({ key: 'main' }).lean();
    if (!doc) {
      return res.status(404).json({ error: 'Site content not initialized' });
    }
    return res.json(doc);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Admin only: update any section of CMS content
router.put('/', requireAdmin, async (req, res) => {
  try {
    const allowedFields = [
      'heroStats',
      'aboutStats',
      'services',
      'testimonials',
      'caseStudies',
      'projectsOnly',
      'brandLogos',
      'brandLogosRow2',
      'locations',
      'settings',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const doc = await SiteContent.findOneAndUpdate(
      { key: 'main' },
      { $set: updates },
      { new: true, upsert: true }
    ).lean();

    return res.json(doc);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
