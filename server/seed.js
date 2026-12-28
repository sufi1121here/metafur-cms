import bcrypt from 'bcryptjs';
import User from './models/User.js';
import SiteContent from './models/SiteContent.js';
import {
  HERO_STATS,
  ABOUT_STATS,
  SERVICES,
  TESTIMONIALS,
  CASE_STUDIES,
  PROJECTS_ONLY,
  BRAND_LOGOS,
  BRAND_LOGOS_ROW2,
  LOCATIONS,
} from '../src/data/siteData.js';

export async function ensureSeeded() {
  const adminName = process.env.ADMIN_NAME || 'admin';
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@devnest.co').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin';

  const existingAdmin = await User.findOne({ role: 'admin' });
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  if (!existingAdmin) {
    await User.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'admin',
    });
    console.log(`Seeded admin user: ${adminName} (${adminEmail})`);
  } else if (
    existingAdmin.name !== adminName ||
    existingAdmin.email !== adminEmail
  ) {
    existingAdmin.name = adminName;
    existingAdmin.email = adminEmail;
    existingAdmin.passwordHash = passwordHash;
    await existingAdmin.save();
    console.log(`Synced admin user: ${adminName} (${adminEmail})`);
  }

  const existingContent = await SiteContent.findOne({ key: 'main' });
  if (!existingContent) {
    await SiteContent.create({
      key: 'main',
      heroStats: HERO_STATS,
      aboutStats: ABOUT_STATS,
      services: SERVICES,
      testimonials: TESTIMONIALS,
      caseStudies: CASE_STUDIES,
      projectsOnly: PROJECTS_ONLY,
      brandLogos: BRAND_LOGOS,
      brandLogosRow2: BRAND_LOGOS_ROW2,
      locations: LOCATIONS,
    });
    console.log('Seeded initial SiteContent document');
  } else if (Array.isArray(existingContent.services)) {
    // Backfill pageDescription onto existing DB services if missing
    let changed = false;
    const updatedServices = existingContent.services.map((svc) => {
      if (!svc.pageDescription) {
        const match = SERVICES.find((s) => s.id === svc.id);
        if (match?.pageDescription) {
          changed = true;
          return { ...svc, pageDescription: match.pageDescription };
        }
      }
      return svc;
    });
    if (changed) {
      existingContent.services = updatedServices;
      await existingContent.save();
      console.log('Backfilled pageDescription into existing SiteContent.services');
    }
  }

  // Ensure projectsOnly is populated and separated from shared caseStudies
  if (existingContent) {
    const projectOnlyIds = new Set(PROJECTS_ONLY.map((p) => p.id));
    let changed = false;

    if (!Array.isArray(existingContent.projectsOnly) || existingContent.projectsOnly.length === 0) {
      existingContent.projectsOnly = PROJECTS_ONLY;
      changed = true;
    }
    if (Array.isArray(existingContent.caseStudies)) {
      const filtered = existingContent.caseStudies.filter(
        (c) => !projectOnlyIds.has(c.id)
      );
      if (filtered.length !== existingContent.caseStudies.length) {
        existingContent.caseStudies = filtered;
        changed = true;
      }
    }
    if (changed) {
      await existingContent.save();
      console.log('Synced shared caseStudies and projectsOnly in SiteContent');
    }
  }
}
