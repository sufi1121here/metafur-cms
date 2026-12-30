import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
} from 'libphonenumber-js';
import { useContent } from '../context/ContentContext';

const SOCIAL_ICONS = [
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/devnest_co/',
    path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z',
  },
  {
    label: 'Facebook',
    url: 'https://www.facebook.com/devnest.co/',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/company/devnest-co/',
    path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z',
  },
  {
    label: 'YouTube',
    url: 'https://www.youtube.com/channel/UCKxS3Ym7cHIYQQWtCiJLJuQ',
    path: 'M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73Z',
  },
];

export default function ContactFooter() {
  const { content } = useContent();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [country, setCountry] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    brandName: '',
    service: '',
    email: '',
    phone: '',
    message: '',
  });

  const countryOptions = useMemo(() => {
    const regionNames =
      typeof Intl !== 'undefined' && Intl.DisplayNames
        ? new Intl.DisplayNames(['en'], { type: 'region' })
        : null;
    return getCountries()
      .map((code) => ({
        code,
        dial: `+${getCountryCallingCode(code)}`,
        name: regionNames?.of(code) || code,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const handleCountryChange = (nextCode) => {
    setCountry(nextCode);
    setPhoneError('');
    if (!nextCode) {
      setForm((prev) => ({ ...prev, phone: '' }));
      return;
    }
    const dial = `+${getCountryCallingCode(nextCode)}`;
    setForm((prev) => ({
      ...prev,
      phone: `${dial} `,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!country) {
      setPhoneError('Please select a country code.');
      return;
    }
    if (!isValidPhoneNumber(form.phone || '', country)) {
      const selectedName =
        countryOptions.find((c) => c.code === country)?.name || country;
      setPhoneError(`Please enter a valid phone number for ${selectedName}.`);
      return;
    }
    setPhoneError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.error) {
          setPhoneError(data.error);
          setSubmitting(false);
          return;
        }
      }
    } catch {
      // Fallback gracefully if backend isn't running yet
    }
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setCountry('');
      setForm({
        firstName: '',
        lastName: '',
        brandName: '',
        service: '',
        email: '',
        phone: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <footer id="footer" className="bg-white px-3 pt-4 pb-6 sm:px-7">
      <div className="mx-auto max-w-[1920px] overflow-hidden rounded-[24px] bg-[#000000] text-white">
        {/* Centered CTA + Background Image + White HubSpot Form Card */}
        <div className="relative px-5 py-20 sm:px-12 sm:py-28">
          <img
            src="https://framerusercontent.com/images/tFUJ2exuw4jRZJDsDCNbEs62Zug.jpg?width=1920&height=1080"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000000]/70 via-[#000000]/60 to-[#000000]"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-[46px]">
              Ready to Get Started?
              <br />
              We’d Love to Hear From You!
            </h2>
            <p className="mt-4 text-sm font-light text-white/85 sm:text-[16px]">
              Tell us where you want to go. We’ll help you get there{' '}
              <span className="font-normal text-white">
                smarter, faster, and bolder.
              </span>
            </p>
          </div>

          {/* Centered White Form Card */}
          <div className="relative mx-auto mt-10 max-w-md rounded-2xl bg-white p-6 text-[#33475b] shadow-2xl sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#4dff00]" />
                <h3 className="mt-3 text-xl font-semibold text-[#000000]">
                  Thank you!
                </h3>
                <p className="mt-1 text-sm text-[#000000]/70">
                  We&apos;ve received your inquiry and will reply within 24
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#33475b]">
                      First Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                      className="w-full rounded-sm border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-xs text-[#33475b] outline-none focus:border-[#4dff00]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#33475b]">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({ ...form, lastName: e.target.value })
                      }
                      className="w-full rounded-sm border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-xs text-[#33475b] outline-none focus:border-[#4dff00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[#33475b]">
                    Brand Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.brandName}
                    onChange={(e) =>
                      setForm({ ...form, brandName: e.target.value })
                    }
                    className="w-full rounded-sm border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-xs text-[#33475b] outline-none focus:border-[#4dff00]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[#33475b]">
                    Service Required<span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={form.service}
                    onChange={(e) =>
                      setForm({ ...form, service: e.target.value })
                    }
                    className="w-full rounded-sm border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-xs text-[#33475b] outline-none focus:border-[#4dff00]"
                  >
                    <option value="">Please Select</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Branding">Branding</option>
                    <option value="Production">Production</option>
                    <option value="Content Creation">Content Creation</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[#33475b]">
                    Email<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-sm border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-xs text-[#33475b] outline-none focus:border-[#4dff00]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[#33475b]">
                    Phone Number<span className="text-red-500">*</span>
                  </label>
                  <div
                    className={`flex overflow-hidden rounded-sm border bg-[#f5f8fa] focus-within:border-[#4dff00] ${
                      phoneError ? 'border-red-500' : 'border-[#cbd6e2]'
                    }`}
                  >
                    <select
                      aria-label="Country code"
                      required
                      value={country}
                      onChange={(e) => handleCountryChange(e.target.value)}
                      className="max-w-[105px] cursor-pointer border-r border-[#cbd6e2] bg-transparent px-2 py-2 text-[11px] font-medium text-[#33475b] outline-none"
                    >
                      <option value="">Select</option>
                      {countryOptions.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} ({c.dial}) {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setPhoneError('');
                        setForm({ ...form, phone: e.target.value });
                      }}
                      placeholder={
                        country
                          ? `+${getCountryCallingCode(country)} 300 1234567`
                          : 'Phone Number'
                      }
                      className="w-full bg-transparent px-3 py-2 text-xs text-[#33475b] outline-none"
                    />
                  </div>
                  {phoneError && (
                    <p className="mt-1 text-[11px] text-red-600">
                      {phoneError}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-[#33475b]">
                    How Can We Help You?<span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full rounded-sm border border-[#cbd6e2] bg-[#f5f8fa] px-3 py-2 text-xs text-[#33475b] outline-none focus:border-[#4dff00]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-sm bg-[#425b76] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#33475b] disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Locations Row */}
        <div className="mx-5 border-t border-b border-white/12 py-12 sm:mx-12">
          <div className="flex items-center gap-2 text-[13px] font-normal text-[#4dff00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4dff00]" />
            <span>Locations</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {content.locations.map((loc) => (
              <div key={loc.city}>
                <h3 className="text-[20px] font-normal text-white">{loc.city}</h3>
                <p className="mt-3 text-[13px] font-light leading-[1.6] text-white/80">
                  {loc.address}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Contact, Logo & Socials */}
        <div className="mx-5 flex flex-col items-start justify-between gap-8 py-10 sm:mx-12 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-[13px] font-normal text-[#4dff00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4dff00]" />
              <span>Contact</span>
            </div>
            <div className="mt-3 flex flex-col gap-1 text-[17px] font-semibold text-white">
              <a
                href={`tel:${(content.settings?.phone || '+44 20 4621 1746').replace(/\s+/g, '')}`}
                className="transition-colors hover:text-[#4dff00]"
              >
                {content.settings?.phone || '+44 20 4621 1746'}
              </a>
              <a
                href={`mailto:${content.settings?.email || 'info@metafur.co'}`}
                className="transition-colors hover:text-[#4dff00]"
              >
                {content.settings?.email || 'info@metafur.co'}
              </a>
            </div>
          </div>

          <div className="text-left md:text-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center"
            >
              <img
                src={content.settings?.logoDark || '/logo.png'}
                alt="metafur"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </Link>
            <p className="mt-3 text-[13px] font-light text-white/75">
              ©metafur. All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex gap-2.5">
              {SOCIAL_ICONS.map(({ label, url, path }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#4dff00] hover:bg-[#4dff00] hover:text-[#000000]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
            <Link
              to="/contact"
              className="text-[13px] font-light text-white/85 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
