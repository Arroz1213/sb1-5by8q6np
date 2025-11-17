import { useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-black text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <GraduationCap className="w-8 h-8 text-[#F27A24]" />
            <span className="text-2xl font-bold">Yes<span className="text-[#F27A24]">Cursos</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="hover:text-[#F27A24] transition-colors">
              Início
            </button>

            <div className="relative group">
              <button
                className="hover:text-[#F27A24] transition-colors flex items-center gap-1"
                onMouseEnter={() => setIsCoursesOpen(true)}
                onMouseLeave={() => setIsCoursesOpen(false)}
              >
                Cursos
              </button>

              {isCoursesOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 bg-white text-black rounded-lg shadow-xl py-2"
                  onMouseEnter={() => setIsCoursesOpen(true)}
                  onMouseLeave={() => setIsCoursesOpen(false)}
                >
                  <button
                    onClick={() => scrollToSection('courses')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Informática Básica
                  </button>
                  <button
                    onClick={() => scrollToSection('courses')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Informática Avançada
                  </button>
                  <button
                    onClick={() => scrollToSection('courses')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Gestão Empresarial
                  </button>
                  <div className="border-t my-2"></div>
                  <button
                    onClick={() => scrollToSection('ead-courses')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 font-semibold"
                  >
                    Cursos EAD
                  </button>
                </div>
              )}
            </div>

            <button onClick={() => scrollToSection('about')} className="hover:text-[#F27A24] transition-colors">
              Sobre a YesCursos
            </button>

            <button onClick={() => scrollToSection('contact')} className="hover:text-[#F27A24] transition-colors">
              Fale Conosco
            </button>

            <button
              onClick={() => scrollToSection('simulator')}
              className="bg-[#F27A24] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#d66a1f] transition-all hover:scale-105"
            >
              Matricule-se
            </button>
          </nav>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-4 space-y-3">
            <button
              onClick={() => scrollToSection('hero')}
              className="block w-full text-left py-2 hover:text-[#F27A24] transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('courses')}
              className="block w-full text-left py-2 hover:text-[#F27A24] transition-colors"
            >
              Cursos Presenciais
            </button>
            <button
              onClick={() => scrollToSection('ead-courses')}
              className="block w-full text-left py-2 hover:text-[#F27A24] transition-colors"
            >
              Cursos EAD
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 hover:text-[#F27A24] transition-colors"
            >
              Sobre a YesCursos
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 hover:text-[#F27A24] transition-colors"
            >
              Fale Conosco
            </button>
            <button
              onClick={() => scrollToSection('simulator')}
              className="bg-[#F27A24] text-white px-6 py-2.5 rounded-full font-semibold w-full hover:bg-[#d66a1f] transition-colors"
            >
              Matricule-se
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
