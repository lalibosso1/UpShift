import React from 'react';
import { TrendingUp, Sparkles, Calendar } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  // Mock data - substitua por dados reais
  const todayMood = '😊';
  const overallProgress = 68;
  const aiSuggestion = 'Baseado no seu humor hoje, recomendamos uma trilha de desenvolvimento frontend com conteúdo visual.';

  return (
    <div className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <div className="mood-display">
            <div className="mood-emoji">{todayMood}</div>
            <div className="mood-label">Seu humor hoje</div>
          </div>
          <div className="progress-display">
            <div className="progress-header">
              <TrendingUp size={20} />
              <span>Progresso Geral</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${overallProgress}%` }}>
                <span>{overallProgress}%</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-right">
          <div className="ai-suggestion-card">
            <div className="suggestion-header">
              <Sparkles size={18} />
              <span>Sugestão do Dia pela IA</span>
            </div>
            <p className="suggestion-text">{aiSuggestion}</p>
            <div className="suggestion-footer">
              <Calendar size={14} />
              <span>Atualizado há 2 horas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

