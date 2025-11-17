import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CoursesSection } from './components/CoursesSection';
import { Simulator } from './components/Simulator';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CourseModal } from './components/CourseModal';
import { courses } from './data/courses';
import { Course } from './types';

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <CoursesSection courses={courses} onCourseSelect={setSelectedCourse} />
      <Simulator />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      {selectedCourse && (
        <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </div>
  );
}

export default App;
