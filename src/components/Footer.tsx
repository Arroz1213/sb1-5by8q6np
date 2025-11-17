import { MapPin, Phone, Mail, Clock, Instagram, Facebook, GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-8 h-8 text-[#F27A24]" />
              <span className="text-2xl font-bold">Yes<span className="text-[#F27A24]">Cursos</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Transformando vidas através da educação profissionalizante há mais de 15 anos.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#F27A24]">Links Úteis</h3>
            <ul className="space-y-2">
              <li>
                <a href="#courses" className="text-gray-400 hover:text-[#F27A24] transition-colors">
                  Cursos Presenciais
                </a>
              </li>
              <li>
                <a href="#ead-courses" className="text-gray-400 hover:text-[#F27A24] transition-colors">
                  Cursos EAD
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-[#F27A24] transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-[#F27A24] transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#F27A24]">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#F27A24] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Rua Exemplo, 123 - Centro<br />
                  São Paulo - SP, 01000-000
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#F27A24]" />
                <span className="text-gray-400 text-sm">(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#F27A24]" />
                <span className="text-gray-400 text-sm">contato@yescursos.com.br</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#F27A24]">Horário de Atendimento</h3>
            <div className="flex items-start gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#F27A24] flex-shrink-0 mt-0.5" />
              <div className="text-gray-400 text-sm">
                <p>Segunda a Sexta: 08h às 20h</p>
                <p>Sábado: 08h às 14h</p>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-3 text-[#F27A24]">Redes Sociais</h3>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#F27A24] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#F27A24] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} YesCursos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
