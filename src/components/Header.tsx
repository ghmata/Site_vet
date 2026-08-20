import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: isHomePage ? '#servicos' : '/#servicos', label: 'Serviços' },
    { href: isHomePage ? '#contato' : '/#contato', label: 'Contato' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full max-w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border/60 py-2'
          : 'bg-white/90 md:bg-white/80 backdrop-blur-md border-b border-border/40 shadow-xs py-2.5 md:py-3.5'
      }`}
    >
      <div className="container-narrow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-13 md:h-16 w-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <img 
              src="/images/logo.jpeg" 
              alt="Clínica Veterinária Dr. Léo" 
              className="w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl object-contain bg-white shadow-sm group-hover:scale-105 transition-transform duration-300 border border-border/60"
            />
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-lg leading-tight block text-foreground">
                Clínica Veterinária
              </span>
              <span className="inline-flex items-center w-fit px-1.5 py-0.2 rounded-full text-[10px] sm:text-[11px] font-bold bg-primary/10 text-primary">
                Dr. Léo
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-background/50 backdrop-blur-sm px-2 py-1 rounded-full border border-border/50 shadow-sm mx-auto">
            {navLinks.map((link) => (
              link.href.startsWith('/') ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/50 rounded-full transition-all duration-200"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/50 rounded-full transition-all duration-200"
                >
                  {link.label}
                </a>
              )
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+5519999047005" className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              <div className="w-8 h-8 rounded-full bg-muted group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                <Phone className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <span className="hidden lg:inline">(19) 99904-7005</span>
            </a>
            <Button 
              variant="whatsapp" 
              size="sm" 
              asChild
              className="rounded-full shadow-lg shadow-green-500/20 hover:shadow-green-500/30 transition-all duration-300"
            >
              <a
                href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar Consulta
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground/80 hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 w-full max-w-full bg-background/95 backdrop-blur-md border-b border-border shadow-lg animate-fade-in overflow-hidden">
            <nav className="flex flex-col py-5 px-4 space-y-2 w-full">
              {navLinks.map((link) => (
                link.href.startsWith('/') ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="flex items-center justify-between px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                )
              ))}
              <div className="pt-4 mt-2 border-t border-border">
                <Button variant="whatsapp" className="w-full rounded-xl h-12 text-base shadow-lg shadow-green-500/10" asChild>
                  <a
                    href="https://wa.me/5519999047005?text=Olá! Vim pelo site e gostaria de agendar uma consulta."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Agendar Consulta
                  </a>
                </Button>
                <div className="mt-4 text-center">
                    <a href="tel:+5519999047005" className="text-sm text-muted-foreground hover:text-foreground font-medium py-2 px-4 rounded-lg hover:bg-muted inline-flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        (19) 99904-7005
                    </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
