import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Play, BookOpen, Target, TrendingUp } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      title: 'Transforme sua Carreira com IA',
      description: 'Aprenda habilidades do futuro com trilhas personalizadas e ambientes imersivos 3D',
      cta: 'Começar Agora'
    },
    {
      title: 'Reskilling Inteligente',
      description: 'Evolua profissionalmente com cursos adaptados ao seu ritmo e objetivos',
      cta: 'Ver Trilhas'
    },
    {
      title: 'Projeção de Carreira',
      description: 'Visualize seu futuro profissional com nosso mapa de carreira inteligente',
      cta: 'Explorar Carreira'
    },
    {
      title: 'Aprendizado Emocional',
      description: 'Plataforma que se adapta ao seu humor e oferece suporte emocional',
      cta: 'Conhecer Mais'
    }
  ];

  const courses = [
    {
      id: 1,
      title: 'Especialista em Fluxos com IA (AI Workflow Designer)',
      description: 'Ensinar o aluno a integrar IA no dia a dia das empresas, criando fluxos inteligentes para automatizar tarefas, aumentar produtividade e apoiar tomadas de decisão.',
      category: 'Inteligência Artificial',
      level: 'Intermediário'
    },
    {
      id: 2,
      title: 'Desenvolvedor Full Stack Moderno',
      description: 'Torne-se um especialista em desenvolvimento web completo, dominando tecnologias frontend e backend mais demandadas no mercado.',
      category: 'Desenvolvimento',
      level: 'Iniciante'
    },
    {
      id: 3,
      title: 'Design Digital e UX/UI Avançado',
      description: 'Crie experiências digitais excepcionais com design thinking, prototipação e ferramentas modernas de design.',
      category: 'Design',
      level: 'Avançado'
    },
    {
      id: 4,
      title: 'Análise de Dados e Business Intelligence',
      description: 'Transforme dados em insights estratégicos com análise avançada e visualização de dados para tomada de decisão.',
      category: 'Dados',
      level: 'Intermediário'
    },
    {
      id: 5,
      title: 'Energia Verde e Sustentabilidade',
      description: 'Prepare-se para profissões do futuro em energias renováveis, eficiência energética e soluções sustentáveis.',
      category: 'Sustentabilidade',
      level: 'Iniciante'
    },
    {
      id: 6,
      title: 'Liderança e Gestão de Equipes',
      description: 'Desenvolva habilidades de liderança moderna, gestão de equipes remotas e cultura organizacional.',
      category: 'Liderança',
      level: 'Avançado'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselSlides.length]);

  return (
    <div className="home">
      {/* Header */}
      <header className="home-header">
        <div className="header-content">
          <div className="logo">
            <Link to="/">
              <h1>UPSHIFT</h1>
            </Link>
          </div>
          <nav className="header-nav">
            <Link to="/">Início</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/cursos">Cursos</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section / Carousel */}
      <section className="hero-section">
        <div className="hero-carousel">
          {carouselSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <div className="hero-content">
                <h2 className="hero-title">{slide.title}</h2>
                <p className="hero-description">{slide.description}</p>
                <Link to="/dashboard" className="hero-cta">
                  {slide.cta}
                  <ChevronRight size={20} />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Carousel Indicators */}
        <div className="carousel-indicators">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Cursos Section */}
      <section className="cursos-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">CURSOS</h2>
            <p className="section-subtitle">
              Escolha sua trilha de aprendizado e transforme sua carreira
            </p>
          </div>

          <div className="courses-grid-home">
            {courses.map((course) => (
              <div key={course.id} className="course-card-home">
                <div className="course-image">
                  <div className="course-image-placeholder-home">
                    <BookOpen size={48} className="course-icon" />
                  </div>
                </div>
                <div className="course-content">
                  <div className="course-category">{course.category}</div>
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  <div className="course-footer">
                    <span className="course-level">{course.level}</span>
                    <Link to={`/curso/${course.id}`} className="course-link">
                      Ver Detalhes
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/cursos" className="view-all-btn">
              Ver Todos os Cursos
              <TrendingUp size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="features-grid">
            <div className="feature-card">
              <Target size={32} className="feature-icon" />
              <h3>Trilhas Personalizadas</h3>
              <p>Cursos adaptados ao seu perfil e objetivos de carreira</p>
            </div>
            <div className="feature-card">
              <Play size={32} className="feature-icon" />
              <h3>Ambientes Imersivos 3D</h3>
              <p>Simulações realistas para prática em cenários do mundo real</p>
            </div>
            <div className="feature-card">
              <TrendingUp size={32} className="feature-icon" />
              <h3>Projeção de Carreira</h3>
              <p>Visualize seu caminho profissional e evolução esperada</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

