import { NAV_LINKS, SOCIAL_LINKS } from '../../constants';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <a href="#" className="text-2xl font-bold font-[family-name:var(--font-hero)]">FlowCut</a>
        <nav className="flex flex-wrap justify-center gap-6 text-gray-500 text-sm" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white transition">{link.label}</a>
          ))}
        </nav>
        <div className="flex gap-5 text-white">
          {SOCIAL_LINKS.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition text-sm">{social.label}</a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5 mt-10 pt-6 text-center text-gray-600 text-sm max-w-7xl mx-auto">© 2026 FlowCut. All rights reserved.</div>
    </footer>
  );
}
