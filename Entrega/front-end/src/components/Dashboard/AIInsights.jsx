import React from 'react';
import { Brain, TrendingUp, Clock, Lightbulb, Sparkles } from 'lucide-react';
import './AIInsights.css';

const AIInsights = () => {
  // Mock data - substitua por dados reais da IA
  const insights = [
    {
      id: 1,
      type: 'pattern',
      icon: <Clock size={18} />,
      title: 'Padrão de Estudo Detectado',
      message: 'Você tende a estudar mais nas noites de terça-feira.',
      impact: 'Aproveite este padrão para planejar atividades mais complexas.',
    },
    {
      id: 2,
      type: 'learning',
      icon: <Lightbulb size={18} />,
      title: 'Estilo de Aprendizado',
      message: 'Você aprende mais rápido com conteúdo visual.',
      impact: 'Priorizando vídeos e infográficos nas suas recomendações.',
    },
    {
      id: 3,
      type: 'progress',
      icon: <TrendingUp size={18} />,
      title: 'Melhoria Contínua',
      message: 'No último mês, sua produtividade aumentou 12%.',
      impact: 'Continue neste ritmo para alcançar seus objetivos mais rápido.',
    },
    {
      id: 4,
      type: 'achievement',
      icon: <Sparkles size={18} />,
      title: 'Conquista Iminente',
      message: 'Você está prestes a alcançar a skill TypeScript.',
      impact: 'Faltam apenas 2 módulos para completar o curso.',
    },
    {
      id: 5,
      type: 'recommendation',
      icon: <Brain size={18} />,
      title: 'Recomendação Personalizada',
      message: 'Baseado no seu progresso, sugerimos focar em testes automatizados.',
      impact: 'Isso completará seu perfil full stack.',
    },
  ];

  return (
    <div className="ai-insights-card card">
      <div className="card-header">
        <div className="header-left">
          <Brain size={22} className="ai-icon" />
          <h2>Insights da IA</h2>
        </div>
        <div className="ai-badge">
          <Sparkles size={12} />
          <span>Personalizado</span>
        </div>
      </div>

      <div className="insights-intro">
        <p>Análises personalizadas baseadas no seu comportamento e progresso</p>
      </div>

      <div className="insights-list">
        {insights.map(insight => (
          <div key={insight.id} className={`insight-item ${insight.type}`}>
            <div className="insight-icon">{insight.icon}</div>
            <div className="insight-content">
              <div className="insight-title">{insight.title}</div>
              <div className="insight-message">{insight.message}</div>
              <div className="insight-impact">
                <span className="impact-label">Impacto:</span> {insight.impact}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="insights-footer">
        <div className="update-info">
          <Clock size={14} />
          <span>Atualizado há 1 hora</span>
        </div>
        <button className="refresh-insights-btn">
          Atualizar Insights
        </button>
      </div>
    </div>
  );
};

export default AIInsights;

