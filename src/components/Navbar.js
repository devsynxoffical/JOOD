import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { getLanguage, setLanguage } from '../i18n';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

function LanguageMenu({ className = '', mobile = false, onSelect }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(getLanguage);

  return (
    <div className={`relative ${mobile ? 'w-full' : ''}`} onMouseLeave={() => !mobile && setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 ${className}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span>Language</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <div className={`${mobile ? 'mt-2' : 'absolute right-0 top-full pt-3'} min-w-[160px] z-[95]`}>
          <ul role="listbox" className="bg-white rounded-xl border border-[#3E6FB5]/20 shadow-xl overflow-hidden">
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  disabled={l.soon}
                  onClick={() => { setLang(l.code); setOpen(false); setLanguage(l.code); onSelect && onSelect(l.code); }}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm tracking-wider normal-case text-left transition-colors ${lang === l.code ? 'text-[#0B2D5B] font-semibold bg-[#F1F5F9]' : 'text-[#0B2D5B]/80 hover:bg-[#F1F5F9]'} ${l.soon ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <span>{l.label}</span>
                  {l.soon && <span className="text-[9px] uppercase tracking-widest text-[#64748B]">Soon</span>}
                  {lang === l.code && !l.soon && <span className="text-[#3E6FB5]">✓</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * Sticky navbar with blur-on-scroll and mobile drawer.
 * props:
 *  - links: [{ label, to (router path) or href (anchor) }]
 *  - onContactClick
 */
export default function Navbar({ links = [], onContactClick, isDarkHero = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const solid = scrolled || mobileMenuOpen;
  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  // Determine text and component styles based on scroll and dark hero state
  let headerBgClass = '';
  let navLinkClass = '';
  let whatsappBtnClass = '';
  let hamburgerLineClass = '';

  if (solid) {
    // Scrolled or mobile menu open: navy bar, white logo and text
    headerBgClass = 'bg-[#0B2D5B]/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(7,31,64,0.25)] py-2.5';
    navLinkClass = 'text-white/85 hover:text-white';
    whatsappBtnClass = 'border border-white text-white hover:bg-white hover:text-[#0B2D5B]';
    hamburgerLineClass = 'bg-white';
  } else {
    // Top of page: light bar, blue logo and text
    headerBgClass = 'bg-white/90 backdrop-blur-md py-3.5';
    navLinkClass = 'text-[#0B2D5B]/80 hover:text-[#3E6FB5]';
    whatsappBtnClass = 'border border-[#0B2D5B] text-[#0B2D5B] hover:bg-[#0B2D5B] hover:text-white';
    hamburgerLineClass = 'bg-[#0B2D5B]';
  }

  return (
    <>
      <header className={`fixed w-full top-0 z-[90] transition-all duration-500 ${headerBgClass}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <div className="flex-1">
            <Link to="/" className="group inline-flex items-center" aria-label="Jood Building Contracting — Home">
              <Logo
                className={`h-12 md:h-14 w-auto transition-colors duration-500 ${solid ? 'text-white' : 'text-[#0B2D5B]'}`}
              />
              <span
                aria-hidden="true"
                className={`ms-3 md:ms-4 lg:ms-3 xl:ms-4 ps-3 md:ps-4 lg:ps-3 xl:ps-4 border-s-2 font-sans font-semibold uppercase leading-[1.25] tracking-[0.18em] text-[10px] md:text-[12px] lg:text-[10px] lg:tracking-[0.12em] xl:text-[12px] xl:tracking-[0.18em] transition-colors duration-500 ${
                  solid ? 'border-white/40 text-white' : 'border-[#0B2D5B]/30 text-[#0B2D5B]'
                }`}
              >
                Building
                <br />
                Contracting
              </span>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 font-medium flex-[2]">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`nav-link whitespace-nowrap text-[13px] xl:text-sm uppercase tracking-[0.14em] xl:tracking-[0.18em] font-medium transition-colors duration-300 ${isActive(link.to)
                  ? `${solid ? 'text-white border-b border-white' : 'text-[#0B2D5B] border-b border-[#0B2D5B]'} pb-1 font-semibold`
                  : navLinkClass
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <LanguageMenu className={`nav-link whitespace-nowrap text-[13px] xl:text-sm uppercase tracking-[0.14em] xl:tracking-[0.18em] font-medium transition-colors duration-300 ${navLinkClass}`} />
          </nav>

          <div className="flex-1 flex items-center justify-end gap-2 md:gap-3">
            {/* WhatsApp + Call icon buttons */}
            <a
              href="https://wa.me/971566664982"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Abdullah Hasan"
              title="WhatsApp — Abdullah Hasan: +971 56 666 4982"
              className={`inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full transition-all ${whatsappBtnClass}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.524 5.847L.057 23.882a.5.5 0 0 0 .614.614l6.035-1.467A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.693-.5-5.243-1.376l-.375-.217-3.882.944.965-3.795-.232-.391A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
            </a>
            <a
              href="tel:+971566664982"
              aria-label="Call Abdullah Hasan"
              title="Call — Abdullah Hasan: +971 56 666 4982"
              className={`inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full transition-all ${whatsappBtnClass}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px] rounded-full border border-[#3E6FB5]/40 shadow-sm transition-all ${solid ? 'bg-white/10' : 'bg-white'}`}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-[1.5px] transition-all duration-300 ${hamburgerLineClass} ${mobileMenuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
              <span className={`block w-5 h-[1.5px] transition-all duration-300 ${hamburgerLineClass} ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-[1.5px] transition-all duration-300 ${hamburgerLineClass} ${mobileMenuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[85] lg:hidden transition-all duration-500 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="absolute inset-0 bg-[#0B2D5B]/40 backdrop-blur-md" onClick={() => setMobileMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white border-l border-[#3E6FB5]/20 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div className="p-8 pt-24 flex flex-col h-full">
            <div className="text-[#3E6FB5] text-sm tracking-[0.4em] uppercase font-semibold mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#3E6FB5]" />
              Navigation
            </div>
            <nav className="flex flex-col space-y-1">
              {links.map((link, i) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-4 border-b border-[#3E6FB5]/10 transition-all duration-300 text-lg uppercase tracking-widest font-medium ${isActive(link.to)
                    ? 'text-[#3E6FB5] pl-2 font-semibold'
                    : 'text-[#0B2D5B]/80 hover:text-[#3E6FB5] hover:pl-2'
                    }`}
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <span>{link.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#3E6FB5]">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              ))}
              <div className="py-4 border-b border-[#3E6FB5]/10">
                <LanguageMenu mobile className="text-lg uppercase tracking-widest font-medium text-[#0B2D5B]/80 hover:text-[#3E6FB5]" />
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
