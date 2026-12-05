import React, { useState } from 'react';
import { Heart, Coffee, Wind, AlertCircle, Play } from 'lucide-react';
import './WellbeingCard.css';

const WellbeingCard = () => {
  const [currentTip, setCurrentTip] = useState(0);

  const tips = [
    { id: 1, type: 'break', title: 'Hora da Micro-pausa', description: 'Você estudou por 2 horas. Que tal uma pausa de 5 minutos?', action: 'Fazer Pausa' },
    { id: 2, type: 'breathing', title: 'Exercício de Respiração', description: 'Técnica 4-7-8: Inspire 4s, segure 7s, expire 8s.', action: 'Iniciar Exercício' },
    { id: 3, type: 'alert', title: 'Alerta de Sobrecarga', description: 'Você estudou mais de 6 horas hoje. Considere descansar.', action: 'Entendi' },
    { id: 4, type: 'rhythm', title: 'Ritmo Saudável', description: 'Seu ritmo está equilibrado. Mantenha pausas regulares.', action: 'Ver Dicas' },
  ];

  const wellbeingStatus = {
    level: 'Equilibrado',
    score: 75,
    recommendation: 'Seu bem-estar está bom. Continue mantendo um ritmo saudável.',
  };

  return (
    <div className="wellbeing-card card">
      <div className="card-header">
        <div className="header-left">
          <Heart size={22} className="wellbeing-icon" />
          <h2>Saúde Mental e Bem-Estar</h2>
        </div>
        <div className="wellbeing-status">
          <span className={`status-badge ${wellbeingStatus.level.toLowerCase()}`}>
            {wellbeingStatus.level}
          </span>
        </div>
      </div>

      <div className="wellbeing-overview">
        <div className="wellbeing-score">
          <div className="score-circle">
            <div className="score-value">{wellbeingStatus.score}</div>
            <div className="score-label">Bem-estar</div>
          </div>
        </div>
        <div className="wellbeing-recommendation">
          <p>{wellbeingStatus.recommendation}</p>
        </div>
      </div>

      <div className="wellbeing-tips">
        <div className="tip-carousel">
          <div className="tip-card active">
            <div className="tip-icon">
              {tips[currentTip].type === 'break' && <Coffee size={24} />}
              {tips[currentTip].type === 'breathing' && <Wind size={24} />}
              {tips[currentTip].type === 'alert' && <AlertCircle size={24} />}
              {tips[currentTip].type === 'rhythm' && <Heart size={24} />}
            </div>
            <div className="tip-content">
              <h3>{tips[currentTip].title}</h3>
              <p>{tips[currentTip].description}</p>
              <button className="tip-action-btn">
                {tips[currentTip].action}
              </button>
            </div>
          </div>
        </div>

        <div className="tip-navigation">
          {tips.map((tip, index) => (
            <button
              key={tip.id}
              className={`tip-dot ${index === currentTip ? 'active' : ''}`}
              onClick={() => setCurrentTip(index)}
              aria-label={tip.title}
            />
          ))}
        </div>
      </div>

      <div className="wellbeing-quick-actions">
        <h3>Ações Rápidas</h3>
        <div className="quick-actions-grid">
          <button className="quick-action-btn">
            <Wind size={18} />
            <span>Respiração</span>
          </button>
          <button className="quick-action-btn">
            <Coffee size={18} />
            <span>Micro-pausa</span>
          </button>
          <button className="quick-action-btn">
            <Play size={18} />
            <span>Meditação</span>
          </button>
          <button className="quick-action-btn">
            <Heart size={18} />
            <span>Check-in</span>
          </button>
        </div>
      </div>

      <div className="wellbeing-alerts">
        <h3>Alertas e Recomendações</h3>
        <div className="alerts-list">
          <div className="alert-item info">
            <AlertCircle size={16} />
            <span>Você está mantendo um bom equilíbrio entre estudo e descanso.</span>
          </div>
          <div className="alert-item warning">
            <AlertCircle size={16} />
            <span>Lembre-se de fazer pausas a cada 2 horas de estudo.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellbeingCard;

