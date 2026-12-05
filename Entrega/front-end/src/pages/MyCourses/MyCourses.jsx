import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
// Importar coursesData do arquivo CourseDetail
import { coursesData } from '../Course/CourseDetail';
import './MyCourses.css';

const MyCourses = () => {
  const [myCourses, setMyCourses] = useState([]);
  const [courseProgress, setCourseProgress] = useState({});

  useEffect(() => {
    // Buscar IDs dos cursos do localStorage
    const courseIds = JSON.parse(localStorage.getItem('upshift_my_courses') || '[]');
    
    // Mapear IDs para dados completos dos cursos
    const courses = courseIds
      .map(id => coursesData[id])
      .filter(course => course !== undefined);

    setMyCourses(courses);

    // Buscar progresso dos cursos do localStorage (mock inicial - todos 0%)
    const progress = JSON.parse(localStorage.getItem('upshift_course_progress') || '{}');
    const progressMap = {};
    courseIds.forEach(id => {
      progressMap[id] = progress[id] || 0;
    });
    setCourseProgress(progressMap);
  }, []);

  return (
    <div className="my-courses-page">
      <div className="courses-container">
        <div className="page-header">
          <h1 className="page-title">Meus Cursos</h1>
          <p className="page-subtitle">Continue aprendendo de onde parou</p>
        </div>

        {myCourses.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={64} className="empty-icon" />
            <h2>Nenhum curso na sua biblioteca</h2>
            <p>Explore nossos cursos e adicione-os à sua biblioteca para começar a aprender!</p>
            <Link to="/" className="explore-btn">
              Explorar Cursos
            </Link>
          </div>
        ) : (
          <div className="courses-grid">
            {myCourses.map((course) => {
              const progress = courseProgress[course.id] || 0;
              
              return (
                <Link
                  key={course.id}
                  to={`/curso/${course.id}`}
                  className="course-card"
                >
                  <div className="course-image-placeholder">
                    <BookOpen size={48} className="course-placeholder-icon" />
                  </div>
                  
                  <div className="course-progress-bar">
                    <div className="progress-bar-container">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{progress}%</span>
                  </div>

                  <div className="course-card-content">
                    <h3 className="course-card-title">{course.title}</h3>
                    <p className="course-card-description">{course.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;

