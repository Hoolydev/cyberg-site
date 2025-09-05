
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };

  const scrollToTop = () => {
    if (isHomePage) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
    
    if (isMenuOpen) {
      setIsMenuOpen(false);
      document.body.style.overflow = '';
    }
  };

  const handleSectionClick = (sectionId: string) => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
      document.body.style.overflow = '';
    }

    if (isHomePage) {
      // Se estamos na homepage, fazer scroll para a seção
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = window.innerWidth < 768 ? 100 : 80;
        window.scrollTo({
          top: element.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    }
    // Se não estamos na homepage, o Link do React Router vai redirecionar
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 py-2 sm:py-3 md:py-4 transition-all duration-300",
        isScrolled 
          ? "bg-black/90 backdrop-blur-md shadow-lg border-b border-gray-800" 
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link 
          to="/" 
          className="flex items-center space-x-3"
          onClick={scrollToTop}
          aria-label="Cyberg Solutions"
        >
          <div className="text-2xl font-display font-bold text-white">
            <span className="text-red-500">Cyberg</span> Solutions
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link 
            to="/" 
            className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
            onClick={scrollToTop}
          >
            Início
          </Link>
          {isHomePage ? (
            <>
              <a 
                href="#features" 
                className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick('features');
                }}
              >
                Soluções
              </a>
              <a 
                href="#testimonials" 
                className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick('testimonials');
                }}
              >
                Cases
              </a>
            </>
          ) : (
            <>
              <Link 
                to="/#features" 
                className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
              >
                Soluções
              </Link>
              <Link 
                to="/#testimonials" 
                className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
              >
                Cases
              </Link>
            </>
          )}
          <Link 
            to="/blog" 
            className={cn(
              "text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full",
              location.pathname.startsWith('/blog') && "text-red-400 after:w-full"
            )}
          >
            Blog
          </Link>
          {isHomePage ? (
            <a 
              href="#contact" 
              className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick('contact');
              }}
            >
              Contato
            </a>
          ) : (
            <Link 
              to="/#contact" 
              className="text-white hover:text-red-400 py-2 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all hover:after:w-full"
            >
              Contato
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-white p-3 focus:outline-none" 
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={cn(
        "fixed inset-0 z-40 bg-black flex flex-col pt-16 px-6 md:hidden transition-all duration-300 ease-in-out",
        isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
      )}>
        <nav className="flex flex-col space-y-8 items-center mt-8">
          <Link 
            to="/" 
            className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
            onClick={scrollToTop}
          >
            Início
          </Link>
          {isHomePage ? (
            <>
              <a 
                href="#features" 
                className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick('features');
                }}
              >
                Soluções
              </a>
              <a 
                href="#testimonials" 
                className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick('testimonials');
                }}
              >
                Cases
              </a>
            </>
          ) : (
            <>
              <Link 
                to="/#features" 
                className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
                onClick={() => {
                  setIsMenuOpen(false);
                  document.body.style.overflow = '';
                }}
              >
                Soluções
              </Link>
              <Link 
                to="/#testimonials" 
                className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
                onClick={() => {
                  setIsMenuOpen(false);
                  document.body.style.overflow = '';
                }}
              >
                Cases
              </Link>
            </>
          )}
          <Link 
            to="/blog" 
            className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
            onClick={() => {
              setIsMenuOpen(false);
              document.body.style.overflow = '';
            }}
          >
            Blog
          </Link>
          {isHomePage ? (
            <a 
              href="#contact" 
              className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick('contact');
              }}
            >
              Contato
            </a>
          ) : (
            <Link 
              to="/#contact" 
              className="text-xl font-medium py-3 px-6 w-full text-center rounded-lg hover:bg-gray-900 text-white" 
              onClick={() => {
                setIsMenuOpen(false);
                document.body.style.overflow = '';
              }}
            >
              Contato
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
