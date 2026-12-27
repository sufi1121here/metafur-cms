import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    heroStats: { type: Array, default: [] },
    aboutStats: { type: Array, default: [] },
    services: { type: Array, default: [] },
    testimonials: { type: Array, default: [] },
    caseStudies: { type: Array, default: [] },
    brandLogos: { type: Array, default: [] },
    brandLogosRow2: { type: Array, default: [] },
    locations: { type: Array, default: [] },
    settings: {
      type: Object,
      default: {
        phone: '+44 20 4621 1746',
        email: 'info@metafur.co',
        logoLight: '/logo.png',
        logoDark: '/logo.png',
        servicesPageTitle: 'Creative Solutions That Drive Real Growth',
        servicesPageSubtitle:
          'From strategy to execution, we offer full-scale services in marketing, content, branding, and production, built to amplify your brand and deliver measurable impact.',
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteContent', siteContentSchema);
