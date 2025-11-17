import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/courses';

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-[#F27A24] font-semibold text-lg">Depoimentos</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            O que nossos alunos dizem
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Histórias reais de transformação profissional
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <Quote className="w-10 h-10 text-[#F27A24] mb-4" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#F27A24] text-[#F27A24]" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.testimonial}"
              </p>

              <div className="border-t pt-4">
                <p className="font-bold text-gray-900">{testimonial.studentName}</p>
                <p className="text-sm text-gray-600">{testimonial.courseTaken}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
