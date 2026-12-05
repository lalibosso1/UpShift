import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronDown, BookOpen, Check } from 'lucide-react';
import './CourseDetail.css';

// Dados mock de cursos com etapas
export const coursesData = {
  1: {
    id: 1,
    title: 'Especialista em Fluxos com IA (AI Workflow Designer)',
    description:
      'Aprenda a integrar IA no dia a dia das empresas criando fluxos inteligentes para automatizar processos, aumentar produtividade e apoiar decisões.',
    fullDescription:
      'Aprenda a construir fluxos inteligentes que combinam automação, IA generativa e análise de decisões. O aluno entenderá como mapear processos, integrar modelos de IA, criar pipelines complexos e implementar soluções que reduzem custos, aceleram operações e melhoram a tomada de decisão dentro das empresas. Ideal para quem quer dominar automação moderna.',
    category: 'Inteligência Artificial',
    level: 'Intermediário',
    tags: ['Automação', 'IA', 'Workflow', 'Produtividade', 'Empresas', 'Fluxos'],
    stages: [
      {
        id: 1,
        title: 'Fundamentos de Automação e IA Aplicada',
        description:
          'Introdução aos workflows, conceitos de automação, fundamentos de IA generativa e como essas tecnologias se complementam no ambiente corporativo.'
      },
      {
        id: 2,
        title: 'Construção de Fluxos Inteligentes',
        description:
          'Criação de fluxos utilizando agentes, prompts estruturados, árvores de decisão e integrações API. Aprenda padrões usados na indústria.'
      },
      {
        id: 3,
        title: 'Integração com Ferramentas Empresariais',
        description:
          'Conecte fluxos com CRMs, ERPs, bancos de dados, planilhas e ferramentas como Slack, Trello ou sistemas internos.'
      },
      {
        id: 4,
        title: 'Otimização, Monitoramento e Deploy',
        description:
          'Aprenda a testar, medir eficiência, monitorar fluxos e realizar deploy seguro em ambientes reais com boas práticas de automação.'
      }
    ]
  },

  2: {
    id: 2,
    title: 'Desenvolvedor Full Stack Moderno',
    description:
      'Domine o desenvolvimento web completo, criando aplicações modernas e escaláveis com as principais tecnologias do mercado.',
    fullDescription:
      'Torne-se capaz de construir aplicações completas, desde o frontend com React até o backend com Node.js e bancos de dados. O aluno aprenderá desde lógica e base da web até criação de APIs, autenticação, testes, deploy e boas práticas para projetos profissionais.',
    category: 'Desenvolvimento',
    level: 'Iniciante',
    tags: ['Frontend', 'Backend', 'JavaScript', 'React', 'Node.js', 'Full Stack'],
    stages: [
      {
        id: 1,
        title: 'Fundamentos da Web e JavaScript Moderno',
        description:
          'HTML, CSS, lógica de programação e JavaScript ES6+. Criando interfaces básicas e entendendo a estrutura da web.'
      },
      {
        id: 2,
        title: 'Frontend com React',
        description:
          'Criação de componentes, hooks, gerenciamento de estado, roteamento e consumo de APIs usando React.'
      },
      {
        id: 3,
        title: 'Backend com Node.js e Banco de Dados',
        description:
          'Criação de APIs REST com Express, integração com MongoDB/PostgreSQL e autenticação segura.'
      },
      {
        id: 4,
        title: 'Deploy e Boas Práticas',
        description:
          'CI/CD, testes, segurança, documentação e deploy de aplicações completas usando Vercel, Render ou plataformas similares.'
      }
    ]
  },

  3: {
    id: 3,
    title: 'Design Digital e UX/UI Avançado',
    description:
      'Crie experiências digitais modernas com pesquisa, prototipação de alta fidelidade e design focado no usuário.',
    fullDescription:
      'Aprofunde-se em design centrado no usuário, prototipação avançada e construção de interfaces profissionais. O curso abrange desde pesquisa e arquitetura da informação até criação de design systems completos e protótipos interativos no Figma.',
    category: 'Design',
    level: 'Avançado',
    tags: ['Design', 'UX', 'UI', 'Prototipação', 'Figma', 'Design Thinking'],
    stages: [
      {
        id: 1,
        title: 'Pesquisa e UX Fundamentals',
        description:
          'Processo de descoberta, entrevistas, identificação de dores e análise de comportamentos reais dos usuários.'
      },
      {
        id: 2,
        title: 'Arquitetura da Informação e Wireframes',
        description:
          'Criação de fluxos, organização de conteúdo, wireframes de baixa fidelidade e ideação.'
      },
      {
        id: 3,
        title: 'UI Avançada e Design Systems',
        description:
          'Tipografia, cores, componentes, acessibilidade e criação de design systems robustos no Figma.'
      },
      {
        id: 4,
        title: 'Prototipação e Testes com Usuários',
        description:
          'Construção de protótipos interativos, aplicação de testes, análises e melhorias baseadas em dados reais.'
      }
    ]
  },

  4: {
    id: 4,
    title: 'Análise de Dados e Business Intelligence',
    description:
      'Aprenda a organizar, interpretar e transformar dados em insights estratégicos para decisões reais.',
    fullDescription:
      'Domine todo o pipeline de análise de dados: SQL, limpeza, exploração, visualização e apresentação de relatórios. Aprenda Power BI, Excel avançado, Python e melhores práticas do mercado. Ideal para quem quer atuar em dados e BI.',
    category: 'Dados',
    level: 'Intermediário',
    tags: ['Dados', 'BI', 'Analytics', 'Visualização', 'SQL', 'Python'],
    stages: [
      {
        id: 1,
        title: 'Fundamentos e SQL para Análise',
        description:
          'Consultas, joins, filtros, manipulação de tabelas e construção de datasets prontos para análise.'
      },
      {
        id: 2,
        title: 'Limpeza e Exploração de Dados',
        description:
          'Uso de Python e Excel avançado para organizar, preparar e extrair padrões relevantes dos dados.'
      },
      {
        id: 3,
        title: 'Dashboards com Power BI',
        description:
          'Criação de dashboards profissionais, storytelling visual, métricas e boas práticas de design.'
      },
      {
        id: 4,
        title: 'Insights e Tomada de Decisão',
        description:
          'Transformação de análises em recomendações acionáveis. Construção de estudos de caso completos.'
      }
    ]
  },

  5: {
    id: 5,
    title: 'Energia Verde e Sustentabilidade',
    description:
      'Prepare-se para atuar nas carreiras verdes do futuro, aprendendo energia solar, eólica e práticas sustentáveis.',
    fullDescription:
      'Introdução profunda ao mercado de energias renováveis e sustentabilidade. O aluno aprenderá sobre energia solar, eólica, gestão de resíduos, eficiência energética e tendências globais de carreiras verdes. Ideal para quem quer entrar em um setor que cresce mundialmente.',
    category: 'Sustentabilidade',
    level: 'Iniciante',
    tags: ['Energia', 'Sustentabilidade', 'Renovável', 'Verde', 'Futuro', 'Eficiência'],
    stages: [
      {
        id: 1,
        title: 'Fundamentos de Sustentabilidade e Energia Limpa',
        description:
          'ESG, emissões, políticas ambientais e panorama das energias renováveis no mundo.'
      },
      {
        id: 2,
        title: 'Energia Solar e Eólica',
        description:
          'Como funcionam painéis solares, turbinas, sistemas on-grid e off-grid, cálculos básicos e aplicações reais.'
      },
      {
        id: 3,
        title: 'Eficiência Energética e Projetos',
        description:
          'Análise de consumo, redução de custos e criação de soluções sustentáveis aplicáveis.'
      },
      {
        id: 4,
        title: 'Carreiras Verdes e Tendências',
        description:
          'Panorama global de empregos verdes, certificações e caminhos profissionais no setor.'
      }
    ]
  },

  6: {
    id: 6,
    title: 'Liderança e Gestão de Equipes',
    description:
      'Desenvolva habilidades modernas de liderança para equipes presenciais, híbridas ou remotas.',
    fullDescription:
      'Aprenda os fundamentos da liderança moderna, comunicação estratégica, gestão de conflitos, cultura organizacional e motivação de equipes. Perfeito para quem quer assumir posições de gestão ou melhorar resultados com equipes.',
    category: 'Liderança',
    level: 'Avançado',
    tags: ['Liderança', 'Gestão', 'Equipes', 'Remoto', 'Cultura', 'Organização'],
    stages: [
      {
        id: 1,
        title: 'Fundamentos e Autoconhecimento',
        description:
          'Estilos de liderança, inteligência emocional e influência positiva no ambiente de trabalho.'
      },
      {
        id: 2,
        title: 'Gestão de Equipes e Conflitos',
        description:
          'Como estruturar equipes, delegar tarefas, resolver conflitos e manter alta performance.'
      },
      {
        id: 3,
        title: 'Cultura, Feedback e Motivação',
        description:
          'Construção de cultura forte, aplicação de feedback contínuo e manutenção do engajamento.'
      },
      {
        id: 4,
        title: 'Liderança Moderna e Futuro do Trabalho',
        description:
          'Tendências, gestão remota, habilidades do futuro e adaptação ao mercado em transformação.'
      }
    ]
  }
};


const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData[parseInt(id)];

  const [activeStage, setActiveStage] = useState(1);
  const [isAddedToLibrary, setIsAddedToLibrary] = useState(false);

  useEffect(() => {
    // Verificar se o curso existe
    if (!course) {
      navigate('/');
      return;
    }

    // Verificar se curso já está na biblioteca
    const myCourses = JSON.parse(localStorage.getItem('upshift_my_courses') || '[]');
    setIsAddedToLibrary(myCourses.includes(course.id));
  }, [id, course, navigate]);

  const handleAddToLibrary = () => {
    const myCourses = JSON.parse(localStorage.getItem('upshift_my_courses') || '[]');
    
    if (!myCourses.includes(course.id)) {
      myCourses.push(course.id);
      localStorage.setItem('upshift_my_courses', JSON.stringify(myCourses));
      setIsAddedToLibrary(true);
    }
  };

  const handleStageClick = (stageId) => {
    setActiveStage(activeStage === stageId ? null : stageId);
  };

  if (!course) {
    return null;
  }

  return (
    <div className="course-detail">
      {/* Header */}
      <header className="course-header">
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

      <div className="course-detail-container">
        {/* Conteúdo Principal (Esquerda) */}
        <div className="course-main-content">
          <div className="course-media-placeholder">
            <BookOpen size={64} className="media-icon" />
          </div>

          <div className="course-info">
            <h2 className="course-detail-title">{course.title}</h2>
            <p className="course-detail-description">{course.fullDescription}</p>
          </div>
        </div>

        {/* Sidebar (Direita) */}
        <div className="course-sidebar">
          {/* Timeline de Etapas */}
          <div className="timeline-container">
            <div className="timeline">
              {course.stages.map((stage, index) => {
                const isActive = activeStage === stage.id;
                const isLast = index === course.stages.length - 1;

                return (
                  <div key={stage.id} className="timeline-item">
                    <div className="timeline-node-wrapper">
                      <div
                        className={`timeline-node ${isActive ? 'active' : ''}`}
                        onClick={() => handleStageClick(stage.id)}
                      >
                        {isActive && <div className="node-inner"></div>}
                      </div>
                      {!isLast && <div className={`timeline-line ${isActive ? 'active' : ''}`}></div>}
                    </div>
                    
                    <div className="timeline-content">
                      <button
                        className={`timeline-stage-header ${isActive ? 'active' : ''}`}
                        onClick={() => handleStageClick(stage.id)}
                      >
                        <span className="stage-title">{stage.title}</span>
                        <ChevronDown
                          size={16}
                          className={`chevron-icon ${isActive ? 'expanded' : ''}`}
                        />
                      </button>
                      
                      {isActive && (
                        <div className="stage-description">
                          <p>{stage.description}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Botão Adicionar à Biblioteca */}
          <button
            className={`add-to-library-btn ${isAddedToLibrary ? 'added' : ''}`}
            onClick={handleAddToLibrary}
            disabled={isAddedToLibrary}
          >
            {isAddedToLibrary ? (
              <>
                <Check size={18} />
                ADICIONADO À BIBLIOTECA
              </>
            ) : (
              'ADICIONAR À BIBLIOTECA'
            )}
          </button>

          {/* Tags */}
          <div className="course-tags">
            <div className="tags-label">Tags:</div>
            <div className="tags-list">
              {course.tags.map((tag, index) => (
                <span key={index} className="course-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

