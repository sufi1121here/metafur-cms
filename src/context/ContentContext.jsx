import { createContext, useContext, useEffect, useState, useCallback } from 'react';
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
} from '../data/siteData';

const DEFAULT_SETTINGS = {
  phone: '+44 20 4621 1746',
  email: 'info@metafur.co',
  logoLight: '/logo.png',
  logoDark: '/logo.png',
  servicesPageTitle: 'Creative Solutions That Drive Real Growth',
  servicesPageSubtitle:
    'From strategy to execution, we offer full-scale services in marketing, content, branding, and production, built to amplify your brand and deliver measurable impact.',
  projectsPageTitle: 'Work That Speaks for Itself',
  projectsPageSubtitle:
    "Bold identities. Strategic foundations. Unforgettable brands. Explore our work in shaping how the world sees you, and let's make your brand the next one they remember.",
};

const DEFAULT_CONTENT = {
  heroStats: HERO_STATS,
  aboutStats: ABOUT_STATS,
  services: SERVICES,
  testimonials: TESTIMONIALS,
  caseStudies: CASE_STUDIES,
  projectsOnly: PROJECTS_ONLY,
  brandLogos: BRAND_LOGOS,
  brandLogosRow2: BRAND_LOGOS_ROW2,
  locations: LOCATIONS,
  settings: DEFAULT_SETTINGS,
};

const ContentContext = createContext({
  content: DEFAULT_CONTENT,
  loading: false,
  apiOnline: false,
  refreshContent: async () => {},
  updateContent: async () => {},
});

export function ContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content');
      if (res.ok) {
        const data = await res.json();
        setContent({
          heroStats: data.heroStats?.length ? data.heroStats : HERO_STATS,
          aboutStats: data.aboutStats?.length ? data.aboutStats : ABOUT_STATS,
          services: data.services?.length ? data.services : SERVICES,
          testimonials: data.testimonials?.length
            ? data.testimonials
            : TESTIMONIALS,
          caseStudies: data.caseStudies?.length
            ? data.caseStudies
            : CASE_STUDIES,
          projectsOnly: data.projectsOnly?.length
            ? data.projectsOnly
            : PROJECTS_ONLY,
          brandLogos: data.brandLogos?.length ? data.brandLogos : BRAND_LOGOS,
          brandLogosRow2: data.brandLogosRow2?.length
            ? data.brandLogosRow2
            : BRAND_LOGOS_ROW2,
          locations: data.locations?.length ? data.locations : LOCATIONS,
          settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) },
        });
        setApiOnline(true);
      }
    } catch {
      setApiOnline(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  const updateContent = async (updates, token) => {
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to save content');
    }
    const updated = await res.json();
    setContent((prev) => ({ ...prev, ...updated }));
    return updated;
  };

  return (
    <ContentContext.Provider
      value={{ content, loading, apiOnline, refreshContent, updateContent }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
