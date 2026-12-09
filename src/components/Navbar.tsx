import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  visible: boolean;
}

const NAV_LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#letter', label: 'My Letter' },
  { href: '#reasons', label: '10 Reasons' },
  { href: '#gallery', label: 'Memories' },
  { href: '#promises', label: 'Promises' },
];

export function Navbar({ visible }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      const sections = document.querySelectorAll('main section[id]');
      let current = 'top';
      sections.forEach((sec) => {
        const el = sec as HTMLElement;
        if (scrollTop >= el.offsetTop - 160) {
          current = el.id;
        }
      });
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[950] h-[3px] bg-gradient-to-r from-[#6e142a] via-[#e07a90] to-[#dfc08a] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 right-0 left-0 z-[900] border-b border-[#dfc08a]/15 bg-[#0a0609]/78 backdrop-blur-xl transition-transform duration-700 ${
          visible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-8">
          <a
            href="#top"
            className="font-cursive shrink-0 whitespace-nowrap text-[1.75rem] leading-none text-[#f4dfc0] transition-colors hover:text-[#dfc08a]"
          >
            Chris &amp; Precious
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                    isActive ? 'text-[#f4dfc0]' : 'text-[#d5c6c3] hover:text-[#f4dfc0]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[1px] bg-[#dfc08a] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#finale"
              className="hidden shrink-0 whitespace-nowrap rounded-full border border-[#dfc08a]/35 bg-[#6e142a]/60 px-4 py-1.5 text-xs font-medium tracking-[0.04em] text-[#f4dfc0] transition-colors duration-200 hover:bg-[#b92d4d]/70 md:inline-flex"
            >
              Final Surprise
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfc08a]/25 bg-white/[0.03] text-[#f4dfc0] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[890] flex flex-col items-center justify-center gap-6 bg-[#080507]/95 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          mobileOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        {[
          { href: '#story', label: 'Our Love Story' },
          { href: '#letter', label: 'A Letter For You' },
          { href: '#reasons', label: '10 Reasons Why' },
          { href: '#gallery', label: 'Memories Gallery' },
          { href: '#moments', label: 'Favourite Moments' },
          { href: '#promises', label: 'My Promises' },
          { href: '#finale', label: 'The Final Surprise' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={handleLinkClick}
            className="font-serif-editorial py-1 text-2xl tracking-[0.03em] text-[#f9f3f0] transition-colors hover:text-[#dfc08a]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
