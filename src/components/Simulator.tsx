import { useState } from 'react';
import { Calculator, Send } from 'lucide-react';
import { courses } from '../data/courses';

export function Simulator() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: '',
    preference: 'presencial'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedCourse = courses.find(c => c.slug === formData.course);
    const coursePrice = selectedCourse ? selectedCourse.price.toFixed(2) : '0.00';

    const message = `Olá! Gostaria de simular valores para o curso.

Nome: ${formData.name}
Telefone: ${formData.phone}
Curso: ${selectedCourse?.name || 'Não especificado'}
Preferência: ${formData.preference === 'presencial' ? 'Presencial' : 'EAD'}
Valor do curso: R$ ${coursePrice}

Gostaria de saber sobre descontos e formas de pagamento.`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="simulator" className="py-20 bg-gradient-to-br from-[#F27A24] to-[#d66a1f]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 text-white">
            <Calculator className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Simule Valores e Ganhe Desconto
            </h2>
            <p className="text-xl text-white/90">
              Preencha o formulário e descubra as melhores condições para você
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Nome completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Telefone/WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Curso de interesse *
                </label>
                <select
                  required
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F27A24] focus:border-transparent outline-none transition"
                >
                  <option value="">Selecione um curso</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.slug}>
                      {course.name} - {course.type === 'presencial' ? 'Presencial' : 'EAD'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Preferência *
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, preference: 'presencial' })}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      formData.preference === 'presencial'
                        ? 'bg-[#F27A24] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Presencial
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, preference: 'ead' })}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      formData.preference === 'ead'
                        ? 'bg-[#F27A24] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    EAD
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F27A24] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#d66a1f] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-5 h-5" />
                Calcular desconto
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
