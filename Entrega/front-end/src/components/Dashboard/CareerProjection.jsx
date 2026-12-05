import React from 'react';
import { TrendingUp, MapPin, Clock, DollarSign, ArrowRight } from 'lucide-react';
import './CareerProjection.css';

const CareerProjection = () => {
  // Mock data - substitua por dados reais da IA
  const currentCareer = {
    name: 'Desenvolvedor Full Stack',
    currentLevel: 'Júnior',
    nextLevel: 'Pleno',
    progress: 65,
    estimatedTime: '3 meses',
    currentSalary: 'R$ 5.500',
    nextSalary: 'R$ 8.500',
  };

  const careerPath = [
    { id: 1, level: 'Estagiário', completed: true, salary: 'R$ 2.000' },
    { id: 2, level: 'Júnior', completed: true, current: true, salary: 'R$ 5.500' },
    { id: 3, level: 'Pleno', completed: false, salary: 'R$ 8.500' },
    { id: 4, level: 'Sênior', completed: false, salary: 'R$ 12.000' },
    { id: 5, level: 'Tech Lead', completed: false, salary: 'R$ 18.000' },
  ];

  const skills = {
    acquired: ['React', 'Node.js', 'JavaScript', 'HTML/CSS', 'Git'],
    missing: ['TypeScript', 'Docker', 'AWS', 'GraphQL', 'Testes Automatizados'],
  };

  const recommendedCourses = [
    { id: 1, name: 'TypeScript para Iniciantes', fillsGap: 'TypeScript', progress: 0 },
    { id: 2, name: 'Docker Essentials', fillsGap: 'Docker', progress: 0 },
    { id: 3, name: 'AWS Cloud Practitioner', fillsGap: 'AWS', progress: 0 },
  ];

  return (
    <div className="career-projection-card card">
      <div className="card-header">
        <h2>🚀 Projeção de Carreira</h2>
        <div className="career-badge">
          <MapPin size={14} />
          <span>{currentCareer.currentLevel}</span>
        </div>
      </div>

      <div className="career-overview">
        <div className="career-title">{currentCareer.name}</div>
        <div className="career-progress-section">
          <div className="progress-info">
            <span>Progresso para {currentCareer.nextLevel}</span>
            <span className="progress-percentage">{currentCareer.progress}%</span>
          </div>
          <div className="career-progress-bar">
            <div className="career-progress-fill" style={{ width: `${currentCareer.progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="career-path-visual">
        <h3>Mapa Visual da Carreira</h3>
        <div className="path-steps">
          {careerPath.map((step, index) => (
            <div key={step.id} className={`path-step ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`}>
              <div className="step-circle">
                {step.completed ? '✓' : step.current ? '→' : step.id}
              </div>
              <div className="step-info">
                <div className="step-level">{step.level}</div>
                <div className="step-salary">{step.salary}</div>
              </div>
              {index < careerPath.length - 1 && (
                <div className={`path-connector ${step.completed ? 'active' : ''}`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="skills-section">
        <div className="skills-acquired">
          <h4>Skills Adquiridas ({skills.acquired.length})</h4>
          <div className="skills-tags">
            {skills.acquired.map((skill, index) => (
              <span key={index} className="skill-tag acquired">{skill}</span>
            ))}
          </div>
        </div>
        <div className="skills-missing">
          <h4>Skills Faltantes ({skills.missing.length})</h4>
          <div className="skills-tags">
            {skills.missing.map((skill, index) => (
              <span key={index} className="skill-tag missing">{skill}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="recommended-courses-section">
        <h3>Cursos Sugeridos por Lacuna de Skills</h3>
        <div className="courses-list">
          {recommendedCourses.map(course => (
            <div key={course.id} className="course-recommendation">
              <div className="course-info">
                <div className="course-name">{course.name}</div>
                <div className="course-gap">Preenche lacuna: {course.fillsGap}</div>
              </div>
              <button className="course-action-btn">
                Começar <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="career-stats">
        <div className="stat-card">
          <Clock size={18} />
          <div>
            <div className="stat-label">Tempo Estimado</div>
            <div className="stat-value">{currentCareer.estimatedTime}</div>
          </div>
        </div>
        <div className="stat-card">
          <DollarSign size={18} />
          <div>
            <div className="stat-label">Salário Atual</div>
            <div className="stat-value">{currentCareer.currentSalary}</div>
          </div>
        </div>
        <div className="stat-card highlight">
          <TrendingUp size={18} />
          <div>
            <div className="stat-label">Próximo Salário</div>
            <div className="stat-value">{currentCareer.nextSalary}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerProjection;

