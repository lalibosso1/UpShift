import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import "./TodosCursos.css";

const cursos = [
  {
    id: 1,
    title: "Especialista em Fluxos com IA (AI Workflow Designer)",
    description:
      "Aprenda a integrar IA em automações e fluxos inteligentes para empresas.",
    category: "Inteligência Artificial",
    level: "Intermediário",
  },
  {
    id: 2,
    title: "Desenvolvedor Full Stack Moderno",
    description:
      "Domine tecnologias do frontend e backend mais usadas no mercado.",
    category: "Desenvolvimento",
    level: "Iniciante",
  },
  {
    id: 3,
    title: "Design Digital e UX/UI Avançado",
    description:
      "Aprenda práticas modernas de design e crie interfaces profissionais.",
    category: "Design",
    level: "Avançado",
  },
  {
    id: 4,
    title: "Análise de Dados e BI",
    description:
      "Transforme dados em decisões com análise avançada e visualização.",
    category: "Dados",
    level: "Intermediário",
  },
  {
    id: 5,
    title: "Energia Verde e Sustentabilidade",
    description:
      "Prepare-se para o futuro nas áreas de energia renovável e soluções verdes.",
    category: "Sustentabilidade",
    level: "Iniciante",
  },
  {
    id: 6,
    title: "Liderança e Gestão de Equipes",
    description:
      "Desenvolva habilidades de liderança moderna e cultura organizacional.",
    category: "Liderança",
    level: "Avançado",
  },
  {
    id: 7,
    title: "Cybersegurança para Iniciantes",
    description:
      "Fundamentos essenciais para proteger sistemas e informações.",
    category: "Segurança",
    level: "Iniciante",
  },
  {
    id: 8,
    title: "Machine Learning Aplicado",
    description:
      "Construa modelos reais de machine learning com técnicas avançadas.",
    category: "Inteligência Artificial",
    level: "Avançado",
  },
  {
    id: 9,
    title: "Arquitetura de Software Moderna",
    description:
      "Aprenda padrões, escalabilidade e boas práticas arquiteturais.",
    category: "Engenharia de Software",
    level: "Intermediário",
  },
];

export default function Cursos() {
  return (
    <div className="cursos-page">
      <header className="cursos-header">
        <h1>Todos os Cursos</h1>
        <p>Explore nosso catálogo completo de aprendizado</p>
      </header>

      <div className="cursos-grid">
        {cursos.map((curso) => (
          <div key={curso.id} className="curso-card">
            <div className="curso-image">
              <div className="curso-placeholder">
                <BookOpen size={48} className="curso-icon" />
              </div>
            </div>

            <div className="curso-card-content">
              <span className="curso-category">{curso.category}</span>
              <h3 className="curso-title">{curso.title}</h3>
              <p className="curso-description">{curso.description}</p>

              <div className="curso-footer">
                <span className="curso-level">{curso.level}</span>

                <Link to={`/curso/${curso.id}`} className="curso-link">
                  Ver Detalhes <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
