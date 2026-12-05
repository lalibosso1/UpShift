import React from 'react';
import { Trophy, Award, Star, Zap, Target } from 'lucide-react';
import './RewardsGamification.css';

const RewardsGamification = () => {
  // Mock data - substitua por dados reais
  const dailyXP = 450;
  const totalXP = 12500;
  const nextLevelXP = 15000;

  const badges = [
    { id: 1, name: 'Persistência em Dias Ruins', icon: '💪', unlocked: true, progress: 100 },
    { id: 2, name: 'Constância Emocional', icon: '🎯', unlocked: true, progress: 100 },
    { id: 3, name: 'Superou a Semana', icon: '🏆', unlocked: true, progress: 100 },
    { id: 4, name: 'Mestre do Humor', icon: '😎', unlocked: false, progress: 75 },
    { id: 5, name: 'Aprendiz Ávido', icon: '📚', unlocked: false, progress: 60 },
  ];

  const rewards = [
    { id: 1, name: 'Aula Bônus: React Avançado', unlocked: true, icon: '🎁' },
    { id: 2, name: 'Avatar Premium', unlocked: true, icon: '👤' },
    { id: 3, name: 'Tema Dark Pro', unlocked: false, icon: '🌙' },
    { id: 4, name: 'Acesso Antecipado', unlocked: false, icon: '🔓' },
  ];

  const missions = [
    { id: 1, title: 'Você está cansado, atividade leve disponível', type: 'light', completed: false },
    { id: 2, title: 'Complete 3 módulos hoje', type: 'normal', completed: false },
    { id: 3, title: 'Mantenha o humor positivo por 3 dias', type: 'challenge', completed: false },
  ];

  return (
    <div className="rewards-gamification-card card">
      <div className="card-header">
        <h2>🎮 Recompensas e Motivação Inteligente</h2>
      </div>

      <div className="xp-section">
        <div className="xp-display">
          <div className="xp-info">
            <Zap size={20} className="xp-icon" />
            <div>
              <div className="xp-label">XP Diário Baseado no Humor</div>
              <div className="xp-value">+{dailyXP} XP</div>
            </div>
          </div>
          <div className="xp-progress">
            <div className="xp-bar-container">
              <div className="xp-bar" style={{ width: `${(totalXP / nextLevelXP) * 100}%` }}>
                <span>{totalXP} / {nextLevelXP} XP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="missions-section">
        <h3>Missões Personalizadas do Dia</h3>
        <div className="missions-list">
          {missions.map(mission => (
            <div key={mission.id} className={`mission-item ${mission.type}`}>
              <Target size={16} />
              <span>{mission.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="badges-section">
        <h3>Badges Relacionados ao Humor</h3>
        <div className="badges-grid">
          {badges.map(badge => (
            <div key={badge.id} className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}>
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-name">{badge.name}</div>
              {!badge.unlocked && (
                <div className="badge-progress">
                  <div className="badge-progress-bar" style={{ width: `${badge.progress}%` }}></div>
                  <span>{badge.progress}%</span>
                </div>
              )}
              {badge.unlocked && <Award size={14} className="unlocked-icon" />}
            </div>
          ))}
        </div>
      </div>

      <div className="rewards-section">
        <h3>Recompensas Desbloqueadas</h3>
        <div className="rewards-grid">
          {rewards.map(reward => (
            <div key={reward.id} className={`reward-card ${reward.unlocked ? 'unlocked' : 'locked'}`}>
              <div className="reward-icon">{reward.icon}</div>
              <div className="reward-name">{reward.name}</div>
              {reward.unlocked ? (
                <span className="reward-status unlocked">Desbloqueado</span>
              ) : (
                <span className="reward-status locked">Bloqueado</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsGamification;

