import { X, Check, Clock, Award, MapPin, Monitor, DollarSign } from 'lucide-react';
import { Course } from '../types';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
}

export function CourseModal({ course, onClose }: CourseModalProps) {
  if (!course) return null;

  const handleEnroll = () => {
    const message = `Olá! Gostaria de me matricular no curso:

Curso: ${course.name}
Modalidade: ${course.type === 'presencial' ? 'Presencial' : 'EAD'}
Valor: R$ ${course.price.toFixed(2)}

Gostaria de mais informações sobre matrícula e formas de pagamento.`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8">
        <div className="sticky top-0 bg-gradient-to-r from-[#F27A24] to-[#d66a1f] text-white p-6 flex justify-between items-center rounded-t-2xl">
          <div>
            <h2 className="text-3xl font-bold mb-2">{course.name}</h2>
            <div className="flex items-center gap-2">
              {course.type === 'presencial' ? (
                <MapPin className="w-5 h-5" />
              ) : (
                <Monitor className="w-5 h-5" />
              )}
              <span className="font-semibold">
                {course.type === 'presencial' ? 'Presencial' : 'EAD'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Clock className="w-8 h-8 text-[#F27A24]" />
              <div>
                <p className="text-sm text-gray-600">Duração</p>
                <p className="font-semibold">{course.duration}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Award className="w-8 h-8 text-[#F27A24]" />
              <div>
                <p className="text-sm text-gray-600">Carga horária</p>
                <p className="font-semibold">{course.workload}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <DollarSign className="w-8 h-8 text-[#F27A24]" />
              <div>
                <p className="text-sm text-gray-600">Investimento</p>
                <p className="font-semibold text-[#F27A24]">R$ {course.price.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre o curso</h3>
            <p className="text-gray-700 leading-relaxed">{course.description}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">O que você vai aprender</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {course.content.map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#F27A24] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Benefícios do curso</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {course.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-[#F27A24] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Perguntas Frequentes</h3>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-gray-900 mb-1">Preciso ter conhecimento prévio?</p>
                <p className="text-gray-700 text-sm">
                  {course.slug.includes('basica') || course.slug.includes('auxiliar')
                    ? 'Não, o curso é voltado para iniciantes e não requer conhecimento prévio.'
                    : 'É recomendado ter conhecimentos básicos, mas não é obrigatório.'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">Recebo certificado?</p>
                <p className="text-gray-700 text-sm">
                  Sim, ao concluir o curso você receberá certificado reconhecido válido em todo território nacional.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">Como funciona o pagamento?</p>
                <p className="text-gray-700 text-sm">
                  Oferecemos diversas formas de pagamento: cartão de crédito, PIX, boleto e parcelamento. Entre em contato para conhecer as condições.
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 mb-1">Quando começam as turmas?</p>
                <p className="text-gray-700 text-sm">
                  Temos turmas iniciando mensalmente. Entre em contato para saber a próxima turma disponível.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleEnroll}
              className="flex-1 bg-[#F27A24] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#d66a1f] transition-all hover:scale-105 shadow-lg"
            >
              Quero me matricular
            </button>
            <button
              onClick={onClose}
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
