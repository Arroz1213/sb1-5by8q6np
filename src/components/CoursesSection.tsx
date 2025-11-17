import { Course } from '../types';
import { CourseCard } from './CourseCard';

interface CoursesSectionProps {
  courses: Course[];
  onCourseSelect: (course: Course) => void;
}

export function CoursesSection({ courses, onCourseSelect }: CoursesSectionProps) {
  const presencialCourses = courses.filter(c => c.type === 'presencial' && c.isFeatured);
  const eadCourses = courses.filter(c => c.type === 'ead');

  return (
    <>
      <section id="courses" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#F27A24] font-semibold text-lg">Cursos Presenciais</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Nossos Principais Cursos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Aprenda com aulas práticas e professores experientes em nossa unidade
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {presencialCourses.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                onLearnMore={onCourseSelect}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="ead-courses" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#F27A24] font-semibold text-lg">Cursos EAD</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Estude de Onde Estiver
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexibilidade para aprender no seu ritmo, com qualidade e certificado reconhecido
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {eadCourses.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                onLearnMore={onCourseSelect}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
