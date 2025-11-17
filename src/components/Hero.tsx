import { ArrowRight, Calculator, Check } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="bg-gradient-to-br from-black via-gray-900 to-black text-white py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-[#F27A24] text-white px-4 py-2 rounded-full text-sm font-semibold">
                Transforme sua carreira
              </span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Transforme seu futuro com a{' '}
              <span className="text-[#F27A24]">YesCursos</span>
            </h1>

            <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed">
              Cursos Profissionalizantes Presenciais e EAD com valores acessíveis
            </p>

            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-lg">
                <Check className="w-6 h-6 text-[#F27A24] flex-shrink-0" />
                <span>Certificado reconhecido no mercado</span>
              </li>
              <li className="flex items-center gap-3 text-lg">
                <Check className="w-6 h-6 text-[#F27A24] flex-shrink-0" />
                <span>Professores experientes e qualificados</span>
              </li>
              <li className="flex items-center gap-3 text-lg">
                <Check className="w-6 h-6 text-[#F27A24] flex-shrink-0" />
                <span>Aulas práticas e material completo</span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('simulator')}
                className="group bg-[#F27A24] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#d66a1f] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                <Calculator className="w-5 h-5" />
                Simular valores
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                Matricule-se agora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Estudante sorrindo"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-[#F27A24] text-white p-6 rounded-xl shadow-xl hidden lg:block">
              <p className="text-4xl font-bold">+5.000</p>
              <p className="text-sm">Alunos formados</p>
            </div>

            <div className="absolute -top-6 -right-6 bg-white text-black p-6 rounded-xl shadow-xl hidden lg:block">
              <p className="text-4xl font-bold text-[#F27A24]">15+</p>
              <p className="text-sm font-semibold">Anos de experiência</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
