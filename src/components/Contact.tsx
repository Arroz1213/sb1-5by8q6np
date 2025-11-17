import { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import { courses } from '../data/courses';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    course: '',
    contactTime: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedCourse = courses.find(c => c.slug === formData.course);

    const message = `Olá! Gostaria de mais informações sobre os cursos da YesCursos.

Nome: ${formData.name}
Telefone: ${formData.phone}
WhatsApp: ${formData.whatsapp}
Curso de Interesse: ${selectedCourse?.name || 'Não especificado'}
Melhor horário para contato: ${formData.contactTime || 'Qualquer horário'}

Aguardo retorno. Obrigado!`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <MessageCircle className="w-16 h-16 text-[#F27A24] mx-auto mb-4" />
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Entre em Contato
            </h2>
            <p className="text-xl text-gray-600">
              Preencha o formulário e entraremos em contato pelo WhatsApp
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition bg-white"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition bg-white"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition bg-white"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Curso de interesse
                </label>
                <select
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition bg-white"
                >
                  <option value="">Selecione um curso</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.slug}>
                      {course.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Melhor horário para contato
                </label>
                <select
                  value={formData.contactTime}
                  onChange={(e) => setFormData({ ...formData, contactTime: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition bg-white"
                >
                  <option value="">Selecione um horário</option>
                  <option value="Manhã (08h às 12h)">Manhã (08h às 12h)</option>
                  <option value="Tarde (12h às 18h)">Tarde (12h às 18h)</option>
                  <option value="Noite (18h às 21h)">Noite (18h às 21h)</option>
                  <option value="Qualquer horário">Qualquer horário</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F27A24] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#d66a1f] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-5 h-5" />
                Enviar e receber contato pelo WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
