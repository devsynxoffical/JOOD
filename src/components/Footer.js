import { Link } from 'react-router-dom';
import Icon from './Icon';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Building Services', to: '/services' },
  { label: 'Projects', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

const serviceLinks = [
  { label: 'Residential Construction', to: '/services' },
  { label: 'Commercial Construction', to: '/services' },
  { label: 'Industrial Sheds', to: '/services' },
  { label: 'Labour Camps', to: '/services' },
];

const socials = [
  { label: 'WhatsApp', href: 'https://wa.me/971566664982', icon: 'whatsapp' },
  { label: 'Instagram', href: 'https://www.instagram.com/joodcontractinguae', icon: 'instagram' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@jood.building.con', icon: 'tiktok' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jood-building-contracting-2a4788456', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://www.youtube.com/@JoodContracting', icon: 'youtube' },
];

export default function Footer({ onContactClick }) {
  const contactBtnClass =
    'self-start lg:self-auto border border-white text-white hover:bg-white hover:text-[#0B1F3A] transition-colors text-sm uppercase tracking-[0.25em] px-10 py-4';

  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-10">
        {/* Top: inquiry + contact */}
        <div className="grid lg:grid-cols-2 gap-10 pb-14 border-b border-white/15">
          <div>
            <div className="relative inline-flex mb-10">
              <span aria-hidden="true" className="absolute -inset-[3px] rounded-[30px] bg-gradient-to-br from-[#E3C27A] via-[#B8862B] to-[#9A6F1E] opacity-90" />
              <div className="relative bg-white rounded-[28px] px-7 py-6 md:px-9 md:py-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                <Logo className="h-40 md:h-48 w-auto" />
              </div>
            </div>
            <p className="text-white/60 text-base mb-2">For project inquiries, please contact us at</p>
            <a
              href="mailto:info@joodbuildingcontracting.ae"
              className="font-serif text-xl sm:text-2xl lg:text-[32px] font-light text-white hover:text-[#E3C27A] transition-colors break-words lg:whitespace-nowrap"
            >
              info@joodbuildingcontracting.ae
            </a>
            <div className="mt-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2">
              <a href="tel:+971566664982" className="text-white/80 hover:text-white text-lg tracking-wide">
                <span dir="ltr">+971 56 666 4982</span>
              </a>
              <a href="tel:+971564455669" className="text-white/80 hover:text-white text-lg tracking-wide">
                <span className="text-white/55 text-base">Eng. Mohammed:</span> <span dir="ltr">+971 56 445 5669</span>
              </a>
            </div>
            <p className="mt-3 text-white/60 text-base">
              Office Hours: <span className="text-white/85">Saturday – Thursday, <span className="whitespace-nowrap">09:00 – 20:00</span></span>
            </p>
          </div>
          <div className="flex flex-col lg:items-end justify-end gap-8">
            {onContactClick ? (
              <button type="button" onClick={onContactClick} className={contactBtnClass}>
                Contact
              </button>
            ) : (
              <Link to="/contact" className={contactBtnClass}>
                Contact
              </Link>
            )}
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors text-base"
                >
                  <Icon name={s.icon} size={16} />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          <div>
            <p className="text-white/60 text-base leading-relaxed max-w-xs">
              Residential and commercial construction across the UAE,
              delivered by one accountable team.
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-[0.3em] uppercase text-white/50 font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-white/85 hover:text-white transition-colors text-base">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-[0.3em] uppercase text-white/50 font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-white/85 hover:text-white transition-colors text-base">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-[0.3em] uppercase text-white/50 font-semibold mb-6">Location</h4>
            <p className="text-white/85 text-base leading-relaxed">United Arab Emirates</p>
            <p className="text-white/60 text-base mt-4">Serving clients across the UAE</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/55 tracking-wide">
            &copy; {new Date().getFullYear()} Jood Building Contracting. All Rights Reserved.
          </p>
          <p className="text-sm text-white/55 tracking-wide">Quality you trust. Results you see.</p>
        </div>
      </div>
    </footer>
  );
}
