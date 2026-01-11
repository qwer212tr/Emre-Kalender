import React, { useState, useEffect } from 'react';
import { AppStatus } from './types';

interface NavItem {
  label: string;
  href: string;
  submenu?: { label: string; href: string }[];
}

const ThemeToggle: React.FC<{ theme: 'light' | 'dark', onToggle: () => void }> = ({ theme, onToggle }) => {
  return (
    <button 
      onClick={onToggle}
      className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-stone-500 dark:text-stone-400"
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </button>
  );
};

const Navigation: React.FC<{ 
  theme: 'light' | 'dark', 
  onThemeToggle: () => void, 
  onHomeClick: () => void,
  onAboutClick: () => void
}> = ({ theme, onThemeToggle, onHomeClick, onAboutClick }) => {
  const links: NavItem[] = [
    { label: "Ana Sayfa", href: "#" },
    { label: "Hakkında", href: "#" },
    { label: "İletişim", href: "#" },
    { label: "Haberler", href: "#" },
    { label: "Mağaza", href: "#" },
    { label: "Genel Sıralama", href: "#" },
    { label: "Turnuvalar", href: "#" },
    { label: "Skorlar", href: "#" },
    { 
      label: "Ekipler & MVP", 
      href: "#",
      submenu: [
        { label: "Ekipler", href: "#" },
        { label: "MVPLER", href: "#" }
      ]
    },
    { 
      label: "Başvurular", 
      href: "#",
      submenu: [
        { label: "Ekip Başvurusu", href: "#" },
        { label: "Sponsor Başvurusu", href: "#" },
        { label: "Yayıncı Başvurusu", href: "#" },
        { label: "İçerik Üreticisi Başvurusu", href: "#" }
      ]
    },
    { label: "BIHUB", href: "#" }
  ];
  
  const authLinks = ["giriş", "kaydol"];
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);

  const handleLinkClick = (e: React.MouseEvent, link: NavItem) => {
    if (link.submenu) {
      e.preventDefault();
      return; 
    }

    if (link.label === "Ana Sayfa") {
      e.preventDefault();
      onHomeClick();
    } else if (link.label === "Hakkında") {
      e.preventDefault();
      onAboutClick();
    }
    setIsMobileMenuOpen(false);
  };

  const toggleMobileSubmenu = (label: string) => {
    setMobileSubmenuOpen(mobileSubmenuOpen === label ? null : label);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-stone-50/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-900 px-6 py-4 flex items-center transition-colors duration-500">
        <div 
          className="flex items-center space-x-2 shrink-0 cursor-pointer" 
          onClick={onHomeClick}
        >
          <div className="w-8 h-8 bg-stone-900 dark:bg-stone-100 rounded-sm flex items-center justify-center transition-colors">
            <span className="text-white dark:text-stone-900 text-xs font-bold serif">B</span>
          </div>
          <span className="serif font-bold text-stone-800 dark:text-stone-100 tracking-tighter text-xl whitespace-nowrap">Bi Organizasyon</span>
        </div>
        
        <div className="hidden lg:flex flex-1 items-center justify-center space-x-5 px-4">
          {links.map((link) => (
            <div 
              key={link.label} 
              className="relative group py-2"
              onMouseEnter={() => link.submenu && setActiveSubmenu(link.label)}
              onMouseLeave={() => setActiveSubmenu(null)}
            >
              <a 
                href={link.href} 
                onClick={(e) => handleLinkClick(e, link)}
                className={`text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-all duration-300 font-semibold whitespace-nowrap border-b border-transparent hover:border-stone-900 dark:hover:border-stone-100 pb-0.5 flex items-center ${link.submenu ? 'cursor-default' : 'cursor-pointer'}`}
              >
                {link.label}
                {link.submenu && (
                  <svg className={`ml-1 w-3 h-3 transition-transform duration-300 ${activeSubmenu === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </a>

              {link.submenu && (
                <div className={`absolute left-0 top-full pt-2 transition-all duration-300 z-[60] ${activeSubmenu === link.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                  <div className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 shadow-xl rounded-lg py-3 min-w-[220px] overflow-hidden">
                    {link.submenu.map((sub) => (
                      <a 
                        key={sub.label} 
                        href={sub.href}
                        className="block px-6 py-2.5 text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors font-semibold"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-4 ml-auto shrink-0">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <div className="hidden sm:flex items-center space-x-4">
            {authLinks.map((link) => (
              <a 
                key={link} 
                href="#" 
                className={`text-[11px] uppercase tracking-widest transition-all duration-300 font-bold whitespace-nowrap ${
                  link === 'kaydol' 
                    ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 px-5 py-2.5 rounded-full hover:bg-stone-700 dark:hover:bg-stone-300 shadow-sm' 
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {link}
              </a>
            ))}
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-stone-600 dark:text-stone-300 p-1 hover:bg-stone-100 dark:hover:bg-stone-900 rounded-lg transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className={`absolute top-0 right-0 h-full w-[80%] max-sm:w-full bg-stone-50 dark:bg-stone-950 shadow-2xl transition-transform duration-500 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full pt-24 px-8 pb-8 overflow-y-auto no-scrollbar">
            <div className="flex sm:hidden items-center justify-between mb-8 pb-8 border-b border-stone-200 dark:border-stone-900">
              {authLinks.map((link) => (
                <a 
                  key={link} 
                  href="#" 
                  className={`text-[12px] uppercase tracking-widest font-bold ${
                    link === 'kaydol' 
                      ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 px-6 py-3 rounded-full' 
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
            </div>
            <div className="flex flex-col space-y-6">
              {links.map((link) => (
                <div key={link.label} className="flex flex-col">
                  {link.submenu ? (
                    <>
                      <button 
                        onClick={() => toggleMobileSubmenu(link.label)}
                        className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-300 font-bold text-left group"
                      >
                        {link.label}
                        <svg className={`w-4 h-4 transition-transform duration-300 ${mobileSubmenuOpen === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div className={`overflow-hidden transition-all duration-300 ${mobileSubmenuOpen === link.label ? 'max-h-64 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="flex flex-col space-y-4 pl-4 border-l border-stone-200 dark:border-stone-800">
                          {link.submenu.map((sub) => (
                            <a 
                              key={sub.label}
                              href={sub.href}
                              className="text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-500 font-semibold"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <a 
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link)}
                      className="text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-300 font-bold"
                    >
                      {link.label}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Footer: React.FC<{ onLegalClick: (type: string) => void, onAboutClick: () => void, onHomeClick: () => void }> = ({ onLegalClick, onAboutClick, onHomeClick }) => {
  const socialIcons = [
    { name: 'WhatsApp', href: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>, hoverClass: 'hover:text-[#25D366] hover:border-[#25D366]' },
    { name: 'Discord', href: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.862-1.297 1.206-1.99a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.125-.094.249-.192.37-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.37.292a.074.074 0 0 1 .078.01c.12.098.246.198.37.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>, hoverClass: 'hover:text-[#5865F2] hover:border-[#5865F2]' },
    { name: 'Instagram', href: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>, hoverClass: 'hover:text-[#E4405F] hover:border-[#E4405F]' },
    { name: 'X (Twitter)', href: '#', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, hoverClass: 'hover:text-stone-900 dark:hover:text-stone-100 hover:border-stone-900 dark:hover:border-stone-100' },
  ];

  return (
    <footer className="w-full bg-stone-50 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-900 mt-auto pt-16 pb-8 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="space-y-6 lg:col-span-1">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={onHomeClick}>
              <div className="w-8 h-8 bg-stone-900 dark:bg-stone-100 rounded-sm flex items-center justify-center transition-colors">
                <span className="text-white dark:text-stone-900 text-xs font-bold serif">B</span>
              </div>
              <span className="serif font-bold text-stone-800 dark:text-stone-100 tracking-tighter text-xl whitespace-nowrap">Bi Organizasyon</span>
            </div>
            <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed max-w-xs font-light">
              Dijital dünyada iz bırakan etkinlikler, profesyonel turnuvalar ve topluluk odaklı organizasyonlar için yeni nesil platform.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-stone-900 dark:text-stone-100">Kurumsal</h4>
            <ul className="space-y-3">
              <li><button onClick={onAboutClick} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">Hakkında</button></li>
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">İletişim</a></li>
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">Başvurular</a></li>
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">Kariyer</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-stone-900 dark:text-stone-100">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">Turnuvalar</a></li>
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">Mağaza</a></li>
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">BIHUB</a></li>
              <li><a href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light">Genel Sıralama</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-stone-900 dark:text-stone-100">Yasal</h4>
            <ul className="space-y-3">
              <li><button onClick={() => onLegalClick('kullanim-sartlari')} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light text-left">Kullanım Şartları</button></li>
              <li><button onClick={() => onLegalClick('gizlilik-politikasi')} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light text-left">Gizlilik Politikası</button></li>
              <li><button onClick={() => onLegalClick('kvkk-aydinlatma')} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light text-left">KVKK Aydınlatma</button></li>
              <li><button onClick={() => onLegalClick('sss')} className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-sm font-light text-left">Sıkça Sorulan Sorular</button></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-stone-900 dark:text-stone-100">Bizi Takip Edin</h4>
            <div className="grid grid-cols-3 gap-3">
              {socialIcons.map((platform) => (
                <a 
                  key={platform.name} 
                  href={platform.href} 
                  className={`w-11 h-11 border border-stone-200 dark:border-stone-800 rounded-2xl flex items-center justify-center text-stone-400 transition-all duration-300 transform hover:scale-110 shadow-sm ${platform.hoverClass}`}
                >
                  {platform.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-stone-200 dark:border-stone-900">
          <p className="text-stone-400 dark:text-stone-500 text-[10px] tracking-widest uppercase mb-4 md:mb-0 font-medium">
            &copy; 2024 Bi Organizasyon. Tüm Hakları Saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
};

const LegalPage: React.FC<{ type: string }> = ({ type }) => {
  interface LegalContent {
    title: string;
    intro: string;
    sections: { id: string; title: string; body: string; }[];
    contact: string;
    footer?: string;
  }

  const content: Record<string, LegalContent> = {
    'kullanim-sartlari': {
      title: 'KULLANIM ŞARTLARI',
      intro: "Bi Organizasyon'a hoş geldiniz. Aşağıda, web sitemizi ve hizmetlerimizi kullanırken kabul ettiğiniz şartlar bulunmaktadır.",
      sections: [
        { id: '1', title: 'Genel Şartlar', body: 'Web sitemiz üzerinden sunduğumuz hizmetleri kullanarak, bu şartları kabul etmiş olursunuz.' },
        { id: '2', title: 'Hesap Güvenliği', body: 'Sitemizi kullanarak, giriş yapmadan önce kişisel bilgilerinizi koruma sorumluluğunuz bulunmaktadır.' },
        { id: '3', title: 'Hizmetlerin Kullanımı', body: 'Web sitemizde sunulan hizmetleri yalnızca yasal amaçlarla kullanabilirsiniz.' },
        { id: '4', title: 'Sorumluluk Sınırları', body: 'Web sitemizin sağladığı hizmetlerin kesintisiz veya hatasız olacağına dair bir garanti verilmemektedir.' },
        { id: '5', title: 'Değişiklikler', body: 'Bu kullanım şartları, zaman zaman güncellenebilir.' }
      ],
      footer: 'Herhangi bir sorunuz varsa bizimle iletişime geçin.',
      contact: 'tepkipm@biorganizasyon.com.tr'
    },
    'gizlilik-politikasi': {
      title: 'GİZLİLİK POLİTİKASI',
      intro: 'Gizliliğinizi Ciddiye Alıyoruz. Bu Gizlilik Politikası, Bi Organizasyon\'un kişisel bilgilerinizi nasıl topladığı, kullandığı ve koruduğu hakkında bilgi verir.',
      sections: [
        { id: '1', title: 'Kişisel Verilerin Toplanması', body: 'Web sitemizi ziyaret ettiğinizde; adı, e-posta adresi, IP adresi gibi verileri toplayabiliriz.' },
        { id: '2', title: 'Bilgilerin Kullanımı', body: 'Topladığımız bilgiler, size daha iyi hizmet verebilmek için kullanılır.' },
        { id: '3', title: 'Güvenlik', body: 'Kişisel verilerinizin güvenliğini sağlamak için çeşitli güvenlik önlemleri alınmaktadır.' },
        { id: '4', title: 'Çocukların Gizliliği', body: 'Web sitemiz, 13 yaşın altındaki çocuklar için tasarlanmamıştır.' },
        { id: '5', title: 'Değişiklikler', body: 'Bu Gizlilik Politikası zaman zaman güncellenebilir.' }
      ],
      footer: 'Gizlilik politikamızla ilgili herhangi bir sorunuz varsa, bizimle iletişime geçmekten çekinmeyin.',
      contact: 'tepkipm@biorganizasyon.com.tr'
    },
    'kvkk-aydinlatma': {
      title: 'KVKK AYDINLATMA METNİ',
      intro: '6698 Sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinizin işlenmesine ilişkin aydınlatma metnidir.',
      sections: [
        { id: '1', title: 'Veri Sorumlusu', body: 'KVK Kanunu uyarınca, veri sorumlusu Bi Organizasyon\'dur.' },
        { id: '2', title: 'İşlenme Amacı', body: 'Toplanan kişisel verileriniz; turnuva kayıtları ve yasal yükümlülükler gibi amaçlarla işlenecektir.' },
        { id: '3', title: 'Veri Aktarımı', body: 'Verileriniz; iş ortaklarımıza ve kanunen yetkili kurumlara aktarılabilecektir.' },
        { id: '4', title: 'Veri Toplama Yöntemi', body: 'Verileriniz; internet sitesi ve mobil uygulamalar vasıtasıyla toplanmaktadır.' },
        { id: '5', title: 'Veri Sahibi Hakları', body: 'Kişisel veri sahipleri; bilgi talep etme ve düzeltme isteme haklarına sahiptir.' }
      ],
      footer: 'KVKK kapsamındaki haklarınızı kullanmakla ilgili taleplerinizi bize iletebilirsiniz.',
      contact: 'tepkipm@biorganizasyon.com.tr'
    },
    'sss': {
      title: 'SIKÇA SORULAN SORULAR',
      intro: 'Turnuva ödemeleri, kayıt, ücretler ve diğer tüm detaylar hakkında merak ettikleriniz.',
      sections: [
        { id: '1', title: 'Turnuva ödülümü ne zaman alırım?', body: 'Kazandığınız ödüller, turnuva bitiminden ve kontroller tamamlandıktan sonra genellikle 24-48 saat içerisinde BI-Wallet hesabınıza veya belirttiğiniz IBAN adresine aktarılır.' },
        { id: '2', title: 'Turnuvalara katılmak ücretli mi?', body: 'Bi Organizasyon platformunda hem tamamen ücretsiz (Open) hem de sembolik katılım ücretli (Pro) turnuvalar mevcuttur. Turnuva detay sayfasından katılım türünü görebilirsiniz.' },
        { id: '3', title: 'Kayıt ücretini iade alabilir miyim?', body: 'Turnuva başlangıç saatinden 24 saat öncesine kadar yapılan iptal taleplerinde ücret iadesiBI-Wallet bakiyesi olarak anında gerçekleştirilir.' },
        { id: '4', title: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', body: 'Kredi kartı, banka kartı ve BI-Wallet bakiyesi ile tüm işlemlerinizi güvenle gerçekleştirebilirsiniz.' },
        { id: '5', title: 'Turnuvalara katılmak için yaş sınırı var mı?', body: 'Katılmak istediğiniz oyunun resmi yaş sınırları geçerlidir. Ayrıca 18 yaş altı kullanıcılarımızın bazı turnuvalar için veli onayı iletmesi gerekebilir.' },
        { id: '6', title: 'Kayıttan sonra takım arkadaşımı değiştirebilir miyim?', body: 'Evet, turnuva fikstürü çekilmeden (genellikle başlangıçtan 2 saat önce) profilinizdeki "Turnuvalarım" sekmesinden takım arkadaşlarınızı güncelleyebilirsiniz.' },
        { id: '7', title: 'Ödülümden vergi kesintisi yapılacak mı?', body: 'Yürürlükteki Veraset ve İntikal Vergisi kanunu gereğince, yasal sınırın üzerindeki ödül miktarlarında gerekli vergi kesintileri yapılarak net tutar ödenir.' },
        { id: '8', title: 'Turnuva sırasında bağlantım koptu, ne olacak?', body: 'Her oyunun turnuva kural seti farklıdır. Genellikle Valorant ve LoL gibi oyunlarda belirli bir süre "reconnect" hakkınız bulunur. Detaylı kural setini turnuva sayfasında bulabilirsiniz.' },
        { id: '9', title: 'Turnuva fikstürü nasıl oluşturuluyor?', body: 'Fikstürler, turnuva kayıtları kapandıktan sonra tamamen şeffaf ve otomatik bir algoritma ile adil bir şekilde sistem tarafından oluşturulur.' },
        { id: '10', title: 'Maça geç kalırsam ne olur?', body: 'Lobby bekleme süresi genellikle 10 dakikadır. Bu süre içerisinde tam kadro hazır bulunmayan takımlar hükmen mağlup sayılır.' },
        { id: '11', title: 'Kaydımı tamamladım, “onaylı” statüsü ne zaman görünür?', body: 'Kayıt formunuz ve ödemeniz sistem tarafından kontrol edildikten sonra en geç 1 saat içerisinde statünüz güncellenir.' },
        { id: '12', title: 'Turnuva sırasında yetkili ile nasıl iletişime geçerim?', body: 'Aktif turnuvalarda Discord sunucumuz üzerinden açacağınız "Support Ticket" ile veya web sitemizdeki canlı destek butonu ile anlık yardım alabilirsiniz.' },
        { id: '13', title: 'Ödül havuzu hangi sıralamaya nasıl dağıtılır?', body: 'Dağılım tablosu her turnuva için özeldir. Örneğin, bir turnuvada havuzun %50\'si 1., %30\'u 2. ve %20\'si 3. takıma gidebilir.' },
        { id: '14', title: '18 yaşından küçüğüm, veli onayı nasıl iletilir?', body: 'Profil sayfanızda bulunan "Veli Muvafakatnamesi" formunu indirip velinize imzalattıktan sonra fotoğrafını çekerek profilinize yükleyebilirsiniz.' }
      ],
      footer: 'Aradığınız cevabı bulamadınız mı? Destek Ekibiyle İletişime Geçin',
      contact: 'support@biorganizasyon.com.tr'
    }
  };

  const current = content[type] || content['kullanim-sartlari'];

  return (
    <div className="w-full max-w-4xl mx-auto py-16 px-6 fade-in space-y-16 text-left">
      <div className="space-y-6">
        <h2 className="serif text-4xl md:text-6xl font-light text-stone-800 dark:text-stone-100 tracking-tight leading-tight uppercase">
          {current.title}
        </h2>
        <p className="text-stone-500 dark:text-stone-400 text-lg font-light leading-relaxed border-l-2 border-stone-200 dark:border-stone-800 pl-6">
          {current.intro}
        </p>
      </div>
      <div className="space-y-12">
        {current.sections.map((sec) => (
          <div key={sec.id} className="grid grid-cols-1 md:grid-cols-[60px_1fr] gap-6">
            <span className="serif text-5xl font-light text-stone-200 dark:text-stone-900 leading-none">{sec.id}</span>
            <div className="space-y-3">
              <h3 className="text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-sm">{sec.title}</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed font-light">{sec.body}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-12 border-t border-stone-100 dark:border-stone-900 space-y-4">
        <h4 className="text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-xs">İletişim</h4>
        <p className="text-stone-500 dark:text-stone-400 text-sm font-light">
          {current.footer || 'Bizimle her zaman iletişime geçebilirsiniz.'}
        </p>
        <a href={`mailto:${current.contact}`} className="inline-block text-stone-900 dark:text-stone-100 font-bold border-b border-stone-900 dark:border-stone-100 pb-1 text-sm transition-opacity hover:opacity-70">
          {current.contact}
        </a>
      </div>
    </div>
  );
};

const AboutPage: React.FC = () => {
  const socialPlatforms = [
    { 
      name: 'WhatsApp Kanalı', 
      description: 'Güncel haberler ve turnuva duyuruları.', 
      icon: <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>, 
      href: '#' 
    },
    { 
      name: 'Discord', 
      description: 'Toplulukla etkileşim ve turnuva desteği.', 
      icon: <svg className="w-8 h-8 text-[#5865F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.862-1.297 1.206-1.99a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.125-.094.249-.192.37-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.37.292a.074.074 0 0 1 .078.01c.12.098.246.198.37.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>, 
      href: '#' 
    },
    { 
      name: 'Instagram', 
      description: 'Etkinliklerden kareler ve en yeni hikayeler.', 
      icon: <svg className="w-8 h-8 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>, 
      href: '#' 
    }
  ];

  const teamMembers = [
    { name: 'Emre Kalender', role: 'Kurucu & Genel Koordinatör', email: 'tepkipm@biorganizasyon.com.tr', desc: 'Turnuva süreçlerini yönetir, sponsorluk ve strateji planlamasında görev alır.' },
    { name: 'Emre Akyol', role: 'Etkinlik Operasyonları', email: 'support@biorganizasyon.com.tr', desc: 'Başvuru yönetimi, saha organizasyonu ve katılımcı ilişkilerinden sorumludur.' }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-12 space-y-24 text-left fade-in px-4">
      <section className="space-y-6">
        <h2 className="serif text-4xl md:text-6xl font-light text-stone-800 dark:text-stone-100 tracking-tight leading-tight">
          Bi Organizasyon ile <br />
          <span className="italic">Rekabetin Kalbine Yolculuk</span>
        </h2>
        <p className="text-stone-600 dark:text-stone-400 text-lg md:text-xl font-light leading-relaxed max-w-3xl">
          Türkiye’nin dört bir yanından milyonlarca oyuncuyu bir araya getiren, tamamen oyuncu odaklı turnuva ekosistemine hoş geldiniz. Profesyonelden amatöre her seviyede rekabeti erişilebilir kılmak için buradayız.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-stone-200 dark:border-stone-900">
        <div className="space-y-4">
          <h3 className="flex items-center space-x-2 text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-xs">
            <span className="text-stone-400">★</span>
            <span>Misyonumuz</span>
          </h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed font-light">
            Oyun kültürünü demokratikleştirmek: Her oyuncunun yeteneğini sergileyebileceği, şeffaf, güvenli ve ödüllendirici bir turnuva altyapısı sunmak.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="flex items-center space-x-2 text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-xs">
            <span className="text-stone-400">★</span>
            <span>Vizyonumuz</span>
          </h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed font-light">
            2026’ya kadar Türkiye’deki en büyük oyuncu ağına sahip, uluslararası standartlarda dijital organizasyon platformu olmak.
          </p>
        </div>
      </section>

      <section className="space-y-12">
        <div className="text-center space-y-2">
          <h3 className="text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-xs">Topluluğumuza Katılın</h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm font-light">En yeni güncellemeleri takip etmek için bizi her platformdan izleyebilirsiniz.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialPlatforms.map((p) => (
            <div key={p.name} className="p-8 bg-white dark:bg-stone-950 border border-stone-100 dark:border-stone-900 rounded-3xl transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-6">{p.icon}</div>
              <h4 className="text-stone-900 dark:text-stone-100 font-bold text-sm tracking-wide">{p.name}</h4>
              <p className="text-stone-500 dark:text-stone-400 text-xs leading-relaxed font-light mt-2">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-12 pb-12">
        <h3 className="text-stone-900 dark:text-stone-100 font-bold uppercase tracking-widest text-xs text-center">Ekib Arkadaşlarımız</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamMembers.map(m => (
            <div key={m.name} className="bg-white dark:bg-stone-950 p-8 rounded-3xl border border-stone-100 dark:border-stone-900 text-center space-y-4">
              <div className="w-20 h-20 bg-stone-100 dark:bg-stone-900 rounded-full mx-auto flex items-center justify-center text-stone-400">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              </div>
              <div>
                <h4 className="serif text-xl font-bold text-stone-800 dark:text-stone-100">{m.name}</h4>
                <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">{m.role}</p>
              </div>
              <p className="text-stone-500 dark:text-stone-400 text-sm font-light italic">{m.desc}</p>
              <a href={`mailto:${m.email}`} className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 text-xs font-medium underline underline-offset-4 transition-colors">
                {m.email}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const HomePage: React.FC = () => {
  const sponsors = [
    { name: 'VIP OYUN PAZARI', href: 'https://www.vipoyunpazari.com/yayinci/tepki.pm.live?ref', imageUrl: 'https://assets.hyperteknoloji.com/cdn/vipoyunpazari/setting/docAds%C4%B1z%20tasar%C4%B1m%28396%29_3171f0d4f96998a87ace7d91391fcf87.png', highlighted: true },
    { name: 'TECH-G' }, { name: 'ARENA-X' }, { name: 'NEXUS' }, { name: 'PRIME' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-6 space-y-32 py-12 fade-in">
      <section className="text-center space-y-8 py-12">
        <div className="inline-block px-4 py-1.5 bg-stone-100 dark:bg-stone-900 text-stone-500 dark:text-stone-400 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
          Yeni Nesil E-Spor Deneyimi
        </div>
        <h1 className="serif text-5xl md:text-8xl font-light text-stone-800 dark:text-stone-100 tracking-tight leading-tight">
          E-sporun Zirvesinde <br />
          <span className="italic">Yerini Almaya Hazır Mısın?</span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 font-light text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Bi Organizasyon, amatör ruhla profesyonel vizyonu birleştiren Türkiye'nin en dinamik turnuva platformudur. Yeteneklerini konuştur, topluluğa katıl ve büyük ödüller için yarış.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button className="px-10 py-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-full font-bold tracking-widest uppercase text-xs hover:scale-105 transition-all shadow-2xl">
            Aktif Turnuvalar
          </button>
          <button className="px-10 py-4 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 rounded-full font-bold tracking-widest uppercase text-xs hover:bg-stone-100 dark:hover:bg-stone-900 transition-all">
            Hemen Üye Ol
          </button>
        </div>
      </section>

      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-3">
            <h2 className="serif text-4xl font-bold text-stone-800 dark:text-stone-100">Öne Çıkan Turnuvalar</h2>
            <p className="text-stone-500 dark:text-stone-400 font-light">Katılmak için acele et, kontenjanlar hızla doluyor!</p>
          </div>
          <button className="text-[10px] uppercase tracking-widest font-bold text-stone-400 hover:text-stone-800 transition-colors">Tümünü Gör →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { game: 'Valorant', title: 'Bi-Master Pro Cup', prize: '50.000 TL', color: 'text-red-500' },
            { game: 'LoL', title: 'Vadi Savaşları S4', prize: '30.000 TL', color: 'text-blue-500' },
            { game: 'PUBG Mobile', title: 'Mobil Survival King', prize: '20.000 TL', color: 'text-amber-500' },
          ].map((t, i) => (
            <div key={i} className="p-8 bg-white dark:bg-stone-950 border border-stone-100 dark:border-stone-900 rounded-[2.5rem] space-y-6 hover:shadow-xl transition-all">
              <span className={`text-[10px] font-bold tracking-widest uppercase ${t.color}`}>{t.game}</span>
              <h3 className="serif text-2xl font-bold text-stone-800 dark:text-stone-100">{t.title}</h3>
              <div className="pt-4 border-t border-stone-50 dark:border-stone-900">
                <p className="text-[8px] uppercase tracking-widest text-stone-400 font-bold">Ödül Havuzu</p>
                <p className="text-lg font-bold text-stone-800 dark:text-stone-100">{t.prize}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="p-10 bg-white dark:bg-stone-950 border border-stone-100 dark:border-stone-900 rounded-[3rem] space-y-8">
          <div className="inline-block px-4 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase">PC TURNUVALARI</div>
          <h2 className="serif text-4xl font-bold text-stone-800 dark:text-stone-100">Bilgisayar Oyunları</h2>
          <p className="text-stone-500 dark:text-stone-400 text-lg font-light leading-relaxed">Profesyonel turnuva altyapımızla lag-free ve hilesiz bir deneyim yaşa.</p>
        </div>
        <div className="p-10 bg-white dark:bg-stone-950 border border-stone-100 dark:border-stone-900 rounded-[3rem] space-y-8">
          <div className="inline-block px-4 py-1.5 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase">MOBİL TURNUVALAR</div>
          <h2 className="serif text-4xl font-bold text-stone-800 dark:text-stone-100">Mobil Oyunlar</h2>
          <p className="text-stone-500 dark:text-stone-400 text-lg font-light leading-relaxed">Akıllı telefonun senin en büyük silahın. Her yerde, her zaman rekabete ortak ol.</p>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-y border-stone-200 dark:border-stone-900">
        {[{ label: 'Turnuva', value: '1.200+' }, { label: 'Kayıtlı Oyuncu', value: '85.000+' }, { label: 'Dağıtılan Ödül', value: '2.5M TL+' }, { label: 'Partner Yayıncı', value: '150+' }].map((s, i) => (
          <div key={i} className="text-center space-y-2">
            <span className="block text-4xl font-bold text-stone-800 dark:text-stone-100 tracking-tighter">{s.value}</span>
            <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">{s.label}</span>
          </div>
        ))}
      </section>

      <section className="space-y-16">
        <div className="text-center space-y-4"><h2 className="serif text-4xl font-bold text-stone-800 dark:text-stone-100">Neden Biz?</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { title: 'Adil Oyun', desc: 'Gelişmiş anti-cheat sistemleri ve profesyonel hakem heyeti ile herkes eşit şartlarda yarışır.' },
            { title: 'Hızlı Ödemeler', desc: 'Kazandığın ödüller, turnuva bitiminden sonraki 24 saat içinde hesabına aktarılır.' },
            { title: 'Aktif Topluluk', desc: '7/24 aktif Discord sunucumuz ve WhatsApp kanallarımızla hiçbir gelişmeyi kaçırmazsın.' }
          ].map((b, i) => (
            <div key={i} className="space-y-4">
              <div className="w-12 h-12 bg-stone-100 dark:bg-stone-900 rounded-2xl flex items-center justify-center text-stone-400 font-bold serif text-xl mx-auto">{i+1}</div>
              <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100">{b.title}</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed font-light">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 text-center space-y-16">
        <div className="space-y-4"><h3 className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold">Güvenilir Sponsorlarımız</h3></div>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-12">
          {sponsors.map((brand) => (
            <div key={brand.name} className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity">
              {brand.imageUrl ? <img src={brand.imageUrl} alt={brand.name} className="h-12 object-contain" /> : <span className="serif text-2xl font-bold text-stone-400">{brand.name}</span>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.EMPTY);
  const [legalType, setLegalType] = useState<string>('kullanim-sartlari');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark');
  };

  const reset = () => {
    setStatus(AppStatus.EMPTY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showAbout = () => {
    setStatus(AppStatus.ABOUT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showLegal = (type: string) => {
    setLegalType(type);
    setStatus(AppStatus.LEGAL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center canvas-grid selection:bg-stone-200 dark:selection:bg-stone-800 overflow-y-auto">
      <Navigation 
        theme={theme} 
        onThemeToggle={toggleTheme} 
        onHomeClick={reset} 
        onAboutClick={showAbout} 
      />
      <main className="flex-grow flex flex-col items-center justify-center w-full fade-in pt-32 pb-24">
        {status === AppStatus.EMPTY && <HomePage />}
        {status === AppStatus.ABOUT && <AboutPage />}
        {status === AppStatus.LEGAL && <LegalPage type={legalType} />}
      </main>
      <Footer onLegalClick={showLegal} onAboutClick={showAbout} onHomeClick={reset} />
    </div>
  );
};

export default App;
