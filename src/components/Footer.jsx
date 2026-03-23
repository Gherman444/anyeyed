import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { t } from '../translations';

export default function Footer() {
  const { lang } = useLang();
  const text = t[lang];
  const location = useLocation();
  const navigate = useNavigate();

  const handleContactClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact');
    }
  };

  return (
    <footer className="bg-black w-full py-16 px-8 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-[1400px] mx-auto">
        {/* Brand */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <Link to="/" dir="ltr" className="text-xl font-black text-white uppercase tracking-widest font-headline">
            Abu Eyad
          </Link>
          <p className="font-body text-neutral-500 text-sm max-w-sm">{text.footer_desc}</p>
          <div className="flex gap-3">
            {/* Instagram */}
            <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            {/* Behance */}
            <a href="#" aria-label="Behance" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.609.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.34.49-.84.88-1.51 1.15.9.27 1.57.72 2.02 1.37.45.64.67 1.43.67 2.35 0 .75-.14 1.39-.43 1.93-.29.54-.67.98-1.15 1.32-.48.35-1.04.6-1.68.77-.63.17-1.3.26-2.01.26H0V4.51h6.938v-.007zM6.545 10.16c.6 0 1.09-.16 1.47-.48.38-.32.56-.77.56-1.34 0-.32-.06-.59-.17-.81a1.39 1.39 0 00-.46-.53 1.86 1.86 0 00-.68-.3 3.42 3.42 0 00-.84-.09H3.49v3.56h3.055zm.16 5.94c.31 0 .6-.03.89-.09.28-.06.53-.17.75-.32.21-.15.38-.36.51-.62.12-.27.18-.61.18-1.02 0-.82-.23-1.4-.68-1.74-.46-.34-1.07-.51-1.83-.51H3.49v4.3h3.215zM21.69 18.23c-.64.58-1.56.87-2.76.87-.83 0-1.55-.16-2.16-.48a3.8 3.8 0 01-1.43-1.3 5.36 5.36 0 01-.79-1.88 8.8 8.8 0 01-.24-2.08c0-.73.09-1.42.28-2.07a5.4 5.4 0 01.84-1.78c.37-.52.84-.93 1.42-1.24a4.3 4.3 0 012-.46c.9 0 1.65.2 2.26.6.62.4 1.1.91 1.47 1.54.37.63.63 1.34.78 2.13.15.78.2 1.56.15 2.33h-7.07c-.02.81.22 1.47.74 1.98.51.51 1.2.77 2.07.77.62 0 1.14-.16 1.56-.49.42-.32.72-.73.89-1.23h2.92c-.39 1.32-1.05 2.28-1.97 2.88l.04-.03zM22 11.89c-.07-.62-.31-1.14-.72-1.56-.41-.43-.97-.64-1.67-.64-.47 0-.87.09-1.2.26-.33.17-.6.38-.82.64-.22.26-.38.54-.49.85-.11.31-.18.6-.21.88H22zM15.4 4.71h5.8v1.35h-5.8V4.71z"/>
              </svg>
            </a>
            {/* WhatsApp */}
            <a href="https://wa.me/966500000000" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-6">
          <h4 className="font-label text-[10px] font-bold tracking-widest uppercase text-[#FFCC00]">{text.footer_nav}</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/" className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors">{text.nav_projects}</Link></li>
            <li><Link to="/process" className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors">{text.nav_process}</Link></li>
            <li><Link to="/visionaries" className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors">{text.nav_visionaries}</Link></li>
            <li><a href="/#contact" onClick={handleContactClick} className="font-label text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors cursor-pointer">{text.nav_contact}</a></li>
          </ul>
        </div>

        {/* Location */}
        <div className="flex flex-col gap-6">
          <h4 className="font-label text-[10px] font-bold tracking-widest uppercase text-[#FFCC00]">{text.footer_location}</h4>
          <p className="font-body text-neutral-500 text-sm leading-relaxed">
            {lang === 'ar' ? 'حي 14، المركز التجاري' : 'District 14, Commercial Hub'}<br />
            {lang === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
          </p>
          <div className="mt-2">
            <span className="font-label text-[10px] font-bold tracking-widest uppercase text-[#FFCC00] block mb-1">
              {lang === 'ar' ? 'حقوق النشر' : 'Copyright'}
            </span>
            <p className="font-label text-[10px] tracking-widest uppercase text-neutral-500">
              Abu Eyad &copy; {new Date().getFullYear()} | {lang === 'ar' ? 'تحديث التراث' : 'Modernizing Tradition'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
