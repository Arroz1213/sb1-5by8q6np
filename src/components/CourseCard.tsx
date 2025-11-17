import { Clock, Award, ArrowRight, MapPin, Monitor } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onLearnMore: (course: Course) => void;
}

export function CourseCard({ course, onLearnMore }: CourseCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      <div className="h-48 bg-gradient-to-br from-[#F27A24] to-[#d66a1f] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {course.type === 'presencial' ? (
            <MapPin className="w-20 h-20 text-white/20" />
          ) : (
            <Monitor className="w-20 h-20 text-white/20" />
          )}
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-white text-[#F27A24] px-3 py-1 rounded-full text-sm font-semibold">
            {course.type === 'presencial' ? 'Presencial' : 'EAD'}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{course.name}</h3>

        <p className="text-gray-600 mb-4 flex-grow leading-relaxed">
          {course.shortDescription}
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-gray-700">
            <Clock className="w-5 h-5 text-[#F27A24]" />
            <span className="text-sm">
              <strong>Duração:</strong> {course.duration}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-700">
            <Award className="w-5 h-5 text-[#F27A24]" />
            <span className="text-sm">
              <strong>Carga horária:</strong> {course.workload}
            </span>
          </div>
        </div>

        <div className="border-t pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">A partir de</p>
              <p className="text-3xl font-bold text-[#F27A24]">
                R$ {course.price.toFixed(2)}
              </p>
            </div>
          </div>

          <button
            onClick={() => onLearnMore(course)}
            className="w-full bg-[#F27A24] text-white py-3 rounded-lg font-semibold hover:bg-[#d66a1f] transition-colors flex items-center justify-center gap-2 group"
          >
            Saiba mais
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
