import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LogOut,
  Save,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Inbox,
  Layers,
  Briefcase,
  MessageSquareQuote,
  BarChart3,
  Settings,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';

const TABS = [
  { id: 'leads', label: 'Leads', Icon: Inbox },
  { id: 'services', label: 'Services', Icon: Layers },
  { id: 'caseStudies', label: 'Case Studies', Icon: Briefcase },
  { id: 'testimonials', label: 'Testimonials', Icon: MessageSquareQuote },
  { id: 'stats', label: 'Stats & Locations', Icon: BarChart3 },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { content, updateContent } = useContent();
  const token = localStorage.getItem('devnest_admin_token');

  const [tab, setTab] = useState('leads');
  const [leads, setLeads] = useState([]);
  const [draft, setDraft] = useState(content);
  const [toast, setToast] = useState('');
  const [saving, setSaving] = useState(false);

  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('devnest_admin_user') || '{}');
    } catch {
      return {};
    }
  })();

  const [adminProfile, setAdminProfile] = useState({
    name: storedUser.name || 'admin',
    email: storedUser.email || 'admin@metafur.co',
    newPassword: '',
  });

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetch('/api/leads', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('devnest_admin_token');
          navigate('/admin/login');
          return [];
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setLeads(data);
      })
      .catch(() => {});
  }, [token, navigate]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleSave = async (fields) => {
    setSaving(true);
    try {
      const payload = {};
      fields.forEach((f) => {
        if (f === 'caseStudies' || f === 'projectsOnly') {
          payload[f] = (draft[f] || []).map(({ _resultsText, ...item }) => item);
        } else {
          payload[f] = draft[f];
        }
      });
      await updateContent(payload, token);
      showToast('Changes published to MongoDB CMS!');
    } catch (err) {
      showToast(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAdminProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/auth/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(adminProfile),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update settings');
      localStorage.setItem('devnest_admin_user', JSON.stringify(data.user));
      setAdminProfile((prev) => ({ ...prev, newPassword: '' }));
      showToast('Admin account settings updated!');
    } catch (err) {
      showToast(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLeadStatus = async (id, status) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setLeads((prev) => prev.map((l) => (l._id === id ? updated : l)));
      showToast('Lead status updated');
    }
  };

  const handleDeleteLead = async (id) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l._id !== id));
      showToast('Lead deleted');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('devnest_admin_token');
    localStorage.removeItem('devnest_admin_user');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white">
      {/* Top Admin Bar */}
      <header className="border-b border-white/10 bg-[#0a0a0a] px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight">
              metafur<span className="text-[#4dff00]">.</span>
            </span>
            <span className="rounded-full bg-[#4dff00]/15 px-3 py-0.5 text-xs font-semibold text-[#4dff00]">
              Admin CMS ({adminProfile.name})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-1.5 text-xs text-white/80 hover:border-[#4dff00] hover:text-[#4dff00]"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs text-white hover:bg-red-500/20 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2.5 text-xs font-semibold text-[#000000] shadow-xl">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                tab === id
                  ? 'bg-[#4dff00] text-[#000000] font-semibold'
                  : 'bg-[#0a0a0a] text-white/75 hover:bg-white/10'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
              {id === 'leads' && (
                <span className="rounded-full bg-black/20 px-1.5 py-0.5 text-[10px]">
                  {leads.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* LEADS TAB */}
        {tab === 'leads' && (
          <div className="mt-6 space-y-4">
            <h2 className="text-xl font-medium">Contact Form Leads</h2>
            {leads.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-8 text-center text-sm text-white/60">
                No leads submitted yet. Submissions from the website form will
                appear here.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {leads.map((lead) => (
                  <div
                    key={lead._id}
                    className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-white">
                          {lead.firstName} {lead.lastName}
                        </h3>
                        <p className="text-xs text-[#4dff00]">
                          {lead.brandName} • {lead.service}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleLeadStatus(lead._id, e.target.value)
                          }
                          className="rounded-full border border-white/15 bg-[#000000] px-3 py-1 text-xs text-white outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead._id)}
                          className="cursor-pointer rounded-full p-1.5 text-white/50 hover:bg-red-500/20 hover:text-red-400"
                          aria-label="Delete lead"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-white/75">
                      {lead.message}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-3 text-[11px] text-white/60">
                      <span>{lead.email}</span>
                      <span>{lead.phone}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SERVICES CRUD TAB */}
        {tab === 'services' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-medium">
                Manage Services (Home &amp; /services Page)
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const id = `service-${Date.now()}`;
                    setDraft({
                      ...draft,
                      services: [
                        ...draft.services,
                        {
                          id,
                          route: `/services/${id}`,
                          title: 'New Service',
                          tag: 'Growth & Strategy',
                          description: 'Short card description for Home page.',
                          pageDescription:
                            'Detailed description shown on the /services page.',
                          overview:
                            'Full overview shown on the service detail page.',
                          image:
                            'https://framerusercontent.com/images/tFUJ2exuw4jRZJDsDCNbEs62Zug.jpg?width=1920&height=1080',
                          deliverables: ['Strategy', 'Execution', 'Reporting'],
                        },
                      ],
                    });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white hover:border-[#4dff00]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Service</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(['services'])}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? 'Saving...' : 'Publish Services'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {draft.services.map((svc, idx) => (
                <div
                  key={svc.id || idx}
                  className="space-y-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      value={svc.title}
                      onChange={(e) => {
                        const next = [...draft.services];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setDraft({ ...draft, services: next });
                      }}
                      placeholder="Service Title"
                      className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm font-semibold text-[#4dff00] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = draft.services.filter((_, i) => i !== idx);
                        setDraft({ ...draft, services: next });
                      }}
                      className="cursor-pointer rounded-lg p-2 text-white/50 hover:bg-red-500/20 hover:text-red-400"
                      aria-label="Delete service"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={svc.tag || ''}
                      onChange={(e) => {
                        const next = [...draft.services];
                        next[idx] = { ...next[idx], tag: e.target.value };
                        setDraft({ ...draft, services: next });
                      }}
                      placeholder="Tag"
                      className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                    />
                    <input
                      value={svc.route || `/services/${svc.id}`}
                      onChange={(e) => {
                        const next = [...draft.services];
                        next[idx] = { ...next[idx], route: e.target.value };
                        setDraft({ ...draft, services: next });
                      }}
                      placeholder="Route (e.g. /marketing)"
                      className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white/80 outline-none"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={svc.description}
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setDraft({ ...draft, services: next });
                    }}
                    placeholder="Home card description"
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                  />

                  <textarea
                    rows={2}
                    value={svc.pageDescription || ''}
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = {
                        ...next[idx],
                        pageDescription: e.target.value,
                      };
                      setDraft({ ...draft, services: next });
                    }}
                    placeholder="/services page description (optional)"
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                  />

                  <input
                    value={svc.image}
                    onChange={(e) => {
                      const next = [...draft.services];
                      next[idx] = { ...next[idx], image: e.target.value };
                      setDraft({ ...draft, services: next });
                    }}
                    placeholder="Image URL"
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white/75 outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CASE STUDIES TAB */}
        {tab === 'caseStudies' && (
          <div className="mt-6 space-y-10">
            {/* Section 1: Case & Projects (Shared — Home & Projects Page) */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-medium">
                    Case &amp; Projects (Shared — Home &amp; Projects Page)
                  </h2>
                  <p className="text-xs text-white/60">
                    These items appear on both the Home page Case Studies section and the /projects page.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        caseStudies: [
                          ...draft.caseStudies,
                          {
                            id: `case-${Date.now()}`,
                            title: 'New Shared Case',
                            category: 'Branding',
                            bgColor: '#191C1B',
                            image: '',
                            summary: 'Project summary...',
                            results: ['3x ROAS'],
                          },
                        ],
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white hover:border-[#4dff00]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Shared Case</span>
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSave(['caseStudies'])}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saving ? 'Saving...' : 'Publish Shared Cases'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {draft.caseStudies.map((cs, idx) => (
                  <div
                    key={cs.id || idx}
                    className="space-y-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        value={cs.title}
                        onChange={(e) => {
                          const next = [...draft.caseStudies];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, caseStudies: next });
                        }}
                        placeholder="Title"
                        className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm font-semibold text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = draft.caseStudies.filter(
                            (_, i) => i !== idx
                          );
                          setDraft({ ...draft, caseStudies: next });
                        }}
                        className="cursor-pointer rounded-lg p-2 text-white/50 hover:bg-red-500/20 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        value={cs.category}
                        onChange={(e) => {
                          const next = [...draft.caseStudies];
                          next[idx] = { ...next[idx], category: e.target.value };
                          setDraft({ ...draft, caseStudies: next });
                        }}
                        placeholder="Category"
                        className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                      />
                      <input
                        value={cs.bgColor}
                        onChange={(e) => {
                          const next = [...draft.caseStudies];
                          next[idx] = { ...next[idx], bgColor: e.target.value };
                          setDraft({ ...draft, caseStudies: next });
                        }}
                        placeholder="#3BA5E5"
                        className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                      />
                    </div>
                    <input
                      value={cs.image}
                      onChange={(e) => {
                        const next = [...draft.caseStudies];
                        next[idx] = { ...next[idx], image: e.target.value };
                        setDraft({ ...draft, caseStudies: next });
                      }}
                      placeholder="Image URL"
                      className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white/75 outline-none"
                    />
                    <textarea
                      rows={2}
                      value={cs.summary}
                      onChange={(e) => {
                        const next = [...draft.caseStudies];
                        next[idx] = { ...next[idx], summary: e.target.value };
                        setDraft({ ...draft, caseStudies: next });
                      }}
                      placeholder="Summary"
                      className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                    />
                    <div>
                      <label className="mb-1 block text-[11px] text-white/60">
                        Highlights / Results (comma-separated)
                      </label>
                      <input
                        value={
                          cs._resultsText !== undefined
                            ? cs._resultsText
                            : (cs.results || []).join(', ')
                        }
                        onChange={(e) => {
                          const raw = e.target.value;
                          const next = [...draft.caseStudies];
                          next[idx] = {
                            ...next[idx],
                            _resultsText: raw,
                            results: raw
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setDraft({ ...draft, caseStudies: next });
                        }}
                        placeholder="3.5x Brand Recall, 190% D2C Growth, Full Design System"
                        className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-[#4dff00] outline-none focus:border-[#4dff00]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Projects Page Only (/projects) */}
            <div className="space-y-5 border-t border-white/10 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-medium">
                    Projects Page Only (/projects)
                  </h2>
                  <p className="text-xs text-white/60">
                    These items appear only on the /projects page (not on Home).
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        projectsOnly: [
                          ...(draft.projectsOnly || []),
                          {
                            id: `project-${Date.now()}`,
                            title: 'New Project',
                            category: 'Branding',
                            bgColor: '#1a1a1a',
                            image: '',
                            summary: 'Project summary...',
                            results: ['3x Brand Growth'],
                          },
                        ],
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white hover:border-[#4dff00]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Project</span>
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSave(['projectsOnly'])}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saving ? 'Saving...' : 'Publish Projects Page'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {(draft.projectsOnly || []).map((proj, idx) => (
                  <div
                    key={proj.id || idx}
                    className="space-y-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        value={proj.title}
                        onChange={(e) => {
                          const next = [...(draft.projectsOnly || [])];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, projectsOnly: next });
                        }}
                        placeholder="Title"
                        className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm font-semibold text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = (draft.projectsOnly || []).filter(
                            (_, i) => i !== idx
                          );
                          setDraft({ ...draft, projectsOnly: next });
                        }}
                        className="cursor-pointer rounded-lg p-2 text-white/50 hover:bg-red-500/20 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        value={proj.category}
                        onChange={(e) => {
                          const next = [...(draft.projectsOnly || [])];
                          next[idx] = { ...next[idx], category: e.target.value };
                          setDraft({ ...draft, projectsOnly: next });
                        }}
                        placeholder="Category"
                        className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                      />
                      <input
                        value={proj.bgColor}
                        onChange={(e) => {
                          const next = [...(draft.projectsOnly || [])];
                          next[idx] = { ...next[idx], bgColor: e.target.value };
                          setDraft({ ...draft, projectsOnly: next });
                        }}
                        placeholder="#1a1a1a"
                        className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                      />
                    </div>
                    <input
                      value={proj.image}
                      onChange={(e) => {
                        const next = [...(draft.projectsOnly || [])];
                        next[idx] = { ...next[idx], image: e.target.value };
                        setDraft({ ...draft, projectsOnly: next });
                      }}
                      placeholder="Image URL"
                      className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white/75 outline-none"
                    />
                    <textarea
                      rows={2}
                      value={proj.summary}
                      onChange={(e) => {
                        const next = [...(draft.projectsOnly || [])];
                        next[idx] = { ...next[idx], summary: e.target.value };
                        setDraft({ ...draft, projectsOnly: next });
                      }}
                      placeholder="Summary"
                      className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                    />
                    <div>
                      <label className="mb-1 block text-[11px] text-white/60">
                        Highlights / Results (comma-separated)
                      </label>
                      <input
                        value={
                          proj._resultsText !== undefined
                            ? proj._resultsText
                            : (proj.results || []).join(', ')
                        }
                        onChange={(e) => {
                          const raw = e.target.value;
                          const next = [...(draft.projectsOnly || [])];
                          next[idx] = {
                            ...next[idx],
                            _resultsText: raw,
                            results: raw
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setDraft({ ...draft, projectsOnly: next });
                        }}
                        placeholder="3.5x Brand Recall, 190% D2C Growth, Full Design System"
                        className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-[#4dff00] outline-none focus:border-[#4dff00]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {tab === 'testimonials' && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-medium">Manage Testimonials</h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      testimonials: [
                        ...draft.testimonials,
                        {
                          headline: 'Great Results',
                          quote: '“Client quote here...”',
                          author: 'Client Name',
                          role: 'Brand Founder',
                        },
                      ],
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-white hover:border-[#4dff00]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Story</span>
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(['testimonials'])}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saving ? 'Saving...' : 'Publish Stories'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {draft.testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="space-y-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      value={t.headline}
                      onChange={(e) => {
                        const next = [...draft.testimonials];
                        next[idx] = { ...next[idx], headline: e.target.value };
                        setDraft({ ...draft, testimonials: next });
                      }}
                      placeholder="Headline"
                      className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm font-semibold text-white outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = draft.testimonials.filter(
                          (_, i) => i !== idx
                        );
                        setDraft({ ...draft, testimonials: next });
                      }}
                      className="cursor-pointer rounded-lg p-2 text-white/50 hover:bg-red-500/20 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={t.quote}
                    onChange={(e) => {
                      const next = [...draft.testimonials];
                      next[idx] = { ...next[idx], quote: e.target.value };
                      setDraft({ ...draft, testimonials: next });
                    }}
                    placeholder="Quote"
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={t.author}
                      onChange={(e) => {
                        const next = [...draft.testimonials];
                        next[idx] = { ...next[idx], author: e.target.value };
                        setDraft({ ...draft, testimonials: next });
                      }}
                      placeholder="Author"
                      className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                    />
                    <input
                      value={t.role}
                      onChange={(e) => {
                        const next = [...draft.testimonials];
                        next[idx] = { ...next[idx], role: e.target.value };
                        setDraft({ ...draft, testimonials: next });
                      }}
                      placeholder="Role"
                      className="rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STATS & LOCATIONS TAB */}
        {tab === 'stats' && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-medium">Stats &amp; Locations</h2>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  handleSave(['heroStats', 'aboutStats', 'locations'])
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? 'Saving...' : 'Publish All'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {draft.locations.map((loc, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5"
                >
                  <input
                    value={loc.city}
                    onChange={(e) => {
                      const next = [...draft.locations];
                      next[idx] = { ...next[idx], city: e.target.value };
                      setDraft({ ...draft, locations: next });
                    }}
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm font-semibold text-white outline-none"
                  />
                  <textarea
                    rows={2}
                    value={loc.address}
                    onChange={(e) => {
                      const next = [...draft.locations];
                      next[idx] = { ...next[idx], address: e.target.value };
                      setDraft({ ...draft, locations: next });
                    }}
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === 'settings' && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Admin Account Settings */}
            <form
              onSubmit={handleSaveAdminProfile}
              className="space-y-4 rounded-2xl border border-white/10 bg-[#0a0a0a] p-6"
            >
              <h2 className="text-lg font-semibold text-white">
                Admin Account Settings
              </h2>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  Admin Username
                </label>
                <input
                  type="text"
                  required
                  value={adminProfile.name}
                  onChange={(e) =>
                    setAdminProfile({ ...adminProfile, name: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={adminProfile.email}
                  onChange={(e) =>
                    setAdminProfile({ ...adminProfile, email: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  New Password (leave blank to keep current)
                </label>
                <input
                  type="password"
                  value={adminProfile.newPassword}
                  onChange={(e) =>
                    setAdminProfile({
                      ...adminProfile,
                      newPassword: e.target.value,
                    })
                  }
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Update Admin Account</span>
              </button>
            </form>

            {/* Site & Services Page Settings */}
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0a0a0a] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">
                  Site &amp; Services Page Settings
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(['settings'])}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4dff00] px-5 py-2 text-xs font-semibold text-[#000000]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Settings</span>
                </button>
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  Header Logo (Light Background) — URL or Upload
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={draft.settings?.logoLight || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: {
                          ...draft.settings,
                          logoLight: e.target.value,
                        },
                      })
                    }
                    placeholder="/logo.png"
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none focus:border-[#4dff00]"
                  />
                  <label className="shrink-0 cursor-pointer rounded-lg border border-white/15 px-3 py-2 text-xs text-white/80 hover:border-[#4dff00]">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          setDraft((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              logoLight: reader.result,
                            },
                          }));
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                </div>
                {draft.settings?.logoLight && (
                  <div className="mt-2 inline-block rounded-lg bg-[#f5f5f5] px-3 py-1.5">
                    <img
                      src={draft.settings.logoLight}
                      alt="Header logo preview"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs text-white/70">
                  Footer Logo (Dark Background) — URL or Upload
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={draft.settings?.logoDark || ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: {
                          ...draft.settings,
                          logoDark: e.target.value,
                        },
                      })
                    }
                    placeholder="/logo.png"
                    className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none focus:border-[#4dff00]"
                  />
                  <label className="shrink-0 cursor-pointer rounded-lg border border-white/15 px-3 py-2 text-xs text-white/80 hover:border-[#4dff00]">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          setDraft((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              logoDark: reader.result,
                            },
                          }));
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                </div>
                {draft.settings?.logoDark && (
                  <div className="mt-2 inline-block rounded-lg border border-white/10 bg-[#000000] px-3 py-1.5">
                    <img
                      src={draft.settings.logoDark}
                      alt="Footer logo preview"
                      className="h-7 w-auto object-contain"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs text-white/70">
                  Footer Contact Phone
                </label>
                <input
                  type="text"
                  value={draft.settings?.phone || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: { ...draft.settings, phone: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  Footer Contact Email
                </label>
                <input
                  type="email"
                  value={draft.settings?.email || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: { ...draft.settings, email: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  /services Page Heading
                </label>
                <input
                  type="text"
                  value={draft.settings?.servicesPageTitle || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: {
                        ...draft.settings,
                        servicesPageTitle: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  /services Page Subtitle
                </label>
                <textarea
                  rows={3}
                  value={draft.settings?.servicesPageSubtitle || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: {
                        ...draft.settings,
                        servicesPageSubtitle: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  /projects Page Heading
                </label>
                <input
                  type="text"
                  value={draft.settings?.projectsPageTitle || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: {
                        ...draft.settings,
                        projectsPageTitle: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-sm text-white outline-none focus:border-[#4dff00]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-white/70">
                  /projects Page Subtitle
                </label>
                <textarea
                  rows={3}
                  value={draft.settings?.projectsPageSubtitle || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: {
                        ...draft.settings,
                        projectsPageSubtitle: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#000000] px-3 py-2 text-xs text-white outline-none focus:border-[#4dff00]"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
