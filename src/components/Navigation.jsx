import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/', scrollTo: 'home' },
    { name: 'Hackathons', path: '/hackathons' },
    { name: 'About', path: '/about' },
    { name: 'Dashboard', path: '/dashboard' }
  ];

  return (
    <>
      <nav className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${isScrolled 
          ? 'bg-[#0a0a0f]/80 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-purple-500/10' 
          : 'bg-gradient-to-b from-[#0a0a0f]/90 to-transparent backdrop-blur-md'
        }
      `}>
        {/* Gradient Border Effect */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
        
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Enhanced */}
            <Link to="/" className="flex items-center gap-3 group relative">
              {/* Glow effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500" />
              
              <div className="relative w-12 h-12 bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600 rounded-xl flex items-center justify-center font-black text-2xl text-white shadow-lg shadow-purple-500/50 group-hover:shadow-purple-500/80 group-hover:scale-110 transition-all duration-300">
                <span className="relative z-10">C</span>
                {/* Inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl" />
              </div>
              
              <div className="hidden sm:block">
                <span className="font-['Space_Grotesk'] font-black text-2xl bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent group-hover:from-purple-400 group-hover:via-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  CodeCatalyst
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Sparkles size={10} className="text-purple-400" />
                  <span className="text-[10px] text-purple-400 font-medium tracking-wider uppercase">
                    by Zidio
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation - Enhanced */}
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                link.scrollTo ? (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.scrollTo)}
                    className="relative px-5 py-2.5 text-zinc-300 hover:text-white font-semibold transition-all duration-300 group"
                  >
                    <span className="relative z-10">{link.name}</span>
                    {/* Hover background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    {/* Bottom border */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`
                      relative px-5 py-2.5 font-semibold transition-all duration-300 group rounded-lg
                      ${location.pathname === link.path 
                        ? 'text-white bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30' 
                        : 'text-zinc-300 hover:text-white'
                      }
                    `}
                  >
                    <span className="relative z-10">{link.name}</span>
                    {/* Hover background for non-active links */}
                    {location.pathname !== link.path && (
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    )}
                    {/* Active indicator */}
                    {location.pathname === link.path && (
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg animate-pulse" />
                    )}
                    {/* Bottom border for non-active */}
                    {location.pathname !== link.path && (
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                    )}
                  </Link>
                )
              ))}
              
              {/* CTA Button */}
              <Link to="/dashboard">
                <button className="ml-4 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 relative overflow-hidden group">
                  <span className="relative z-10">Get Started</span>
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button - Enhanced */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-12 h-12 flex items-center justify-center text-white bg-white/5 hover:bg-purple-500/20 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden group"
              aria-label="Toggle menu"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 transition-all duration-300" />
              {isMobileMenuOpen ? <X size={24} className="relative z-10" /> : <Menu size={24} className="relative z-10" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Enhanced */}
      <div className={`
        fixed inset-0 z-40 md:hidden transition-all duration-300
        ${isMobileMenuOpen ? 'visible' : 'invisible'}
      `}>
        {/* Backdrop */}
        <div 
          className={`
            absolute inset-0 bg-black/90 backdrop-blur-xl transition-opacity duration-300
            ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}
          `}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div className={`
          absolute top-0 right-0 bottom-0 w-full max-w-sm bg-gradient-to-b from-[#0a0a0f] to-[#12121a] border-l border-purple-500/20
          transition-transform duration-500 ease-out shadow-2xl shadow-purple-500/20
          ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 pointer-events-none" />
          
          <div className="relative flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <span className="font-['Space_Grotesk'] font-black text-2xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Menu
                </span>
                <p className="text-xs text-zinc-500 mt-1">Navigate CodeCatalyst</p>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-white bg-white/5 hover:bg-purple-500/20 rounded-lg border border-white/10 hover:border-purple-500/50 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-2">
                {navLinks.map((link, index) => (
                  link.scrollTo ? (
                    <button
                      key={link.name}
                      onClick={() => scrollToSection(link.scrollTo)}
                      style={{ animationDelay: `${index * 50}ms` }}
                      className="w-full text-left px-5 py-4 text-zinc-300 hover:text-white bg-white/5 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-blue-500/20 rounded-xl font-semibold transition-all border border-transparent hover:border-purple-500/30"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <Link
                      key={link.name}
                      to={link.path}
                      style={{ animationDelay: `${index * 50}ms` }}
                      className={`
                        block px-5 py-4 rounded-xl font-semibold transition-all border
                        ${location.pathname === link.path
                          ? 'text-white bg-gradient-to-r from-purple-500/30 to-blue-500/30 border-purple-500/50 shadow-lg shadow-purple-500/20'
                          : 'text-zinc-300 hover:text-white bg-white/5 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-blue-500/20 border-transparent hover:border-purple-500/30'
                        }
                      `}
                    >
                      {link.name}
                    </Link>
                  )
                ))}
              </div>

              {/* Mobile CTA */}
              <Link to="/dashboard" className="block mt-6">
                <button className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden group">
                  <span className="relative z-10">Get Started →</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </button>
              </Link>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-gradient-to-t from-black/50 to-transparent">
              <div className="text-center">
                <p className="text-xs text-zinc-500 mb-1">Powered by</p>
                <p className="font-bold text-sm bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Zidio technologies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navigation;
