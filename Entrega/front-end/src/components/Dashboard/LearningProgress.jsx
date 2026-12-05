import React from 'react';
import { BookOpen, Clock, Calendar, Award, TrendingUp } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './LearningProgress.css';

const LearningProgress = () => {
  // Mock data - substitua por dados reais
  const currentTrack = {
    name: 'Desenvolvimento Full Stack',
    progress: 68,
    modulesCompleted: 12,
    totalModules: 18,
  };

  const weeklyProgress = [
    { semana: 'Sem 1', horas: 8, modulos: 2 },
    { semana: 'Sem 2', horas: 12, modulos: 3 },
    { semana: 'Sem 3', horas: 10, modulos: 2 },
    { semana: 'Sem 4', horas: 15, modulos: 4 },
    { semana: 'Sem 5', horas: 14, modulos: 3 },
    { semana: 'Sem 6', horas: 16, modulos: 4 },
  ];

  const consistencyData = [
    { dia: 'Dom', estudou: 0 },
    { dia: 'Seg', estudou: 2 },
    { dia: 'Ter', estudou: 3 },
    { dia: 'Qua', estudou: 1 },
    { dia: 'Qui', estudou: 2 },
    { dia: 'Sex', estudou: 3 },
    { dia: 'Sáb', estudou: 1 },
  ];

  const stats = {
    weeklyHours: 16,
    consecutiveDays: 5,
    averageGrade: 8.5,
    difficultiesDetected: ['Algoritmos Complexos', 'Async/Await'],
  };

  return (
    <div className="learning-progress-card card">
      <div className="card-header">
        <h2>📚 Progresso nas Trilhas de Aprendizagem</h2>
      </div>

      <div className="track-overview">
        <div className="track-name">
          <BookOpen size={20} />
          <span>{currentTrack.name}</span>
        </div>
        <div className="track-progress">
          <div className="progress-info-row">
            <span>Progresso da Trilha</span>
            <span className="progress-percentage">{currentTrack.progress}%</span>
          </div>
          <div className="track-progress-bar">
            <div className="track-progress-fill" style={{ width: `${currentTrack.progress}%` }}></div>
          </div>
          <div className="modules-info">
            {currentTrack.modulesCompleted} de {currentTrack.totalModules} módulos concluídos
          </div>
        </div>
      </div>

      <div className="progress-stats-grid">
        <div className="stat-item">
          <Clock size={18} />
          <div>
            <div className="stat-label">Tempo Estudado</div>
            <div className="stat-value">{stats.weeklyHours}h/semana</div>
          </div>
        </div>
        <div className="stat-item">
          <Calendar size={18} />
          <div>
            <div className="stat-label">Consistência</div>
            <div className="stat-value">{stats.consecutiveDays} dias consecutivos</div>
          </div>
        </div>
        <div className="stat-item">
          <Award size={18} />
          <div>
            <div className="stat-label">Nota Média</div>
            <div className="stat-value">{stats.averageGrade}/10</div>
          </div>
        </div>
      </div>

      <div className="weekly-chart">
        <h3>Tempo de Estudo Semanal</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={weeklyProgress}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="semana" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="horas" stroke="#50b2e0" fill="#50b2e0" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="consistency-chart">
        <h3>Histórico de Consistência</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={consistencyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dia" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="estudou" stroke="#10b981" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="difficulties-section">
        <h3>Dificuldades Detectadas</h3>
        <div className="difficulties-list">
          {stats.difficultiesDetected.map((difficulty, index) => (
            <div key={index} className="difficulty-item">
              <TrendingUp size={14} />
              <span>{difficulty}</span>
              <button className="help-btn">Ajuda Extra</button>
            </div>
          ))}
        </div>
      </div>

      <div className="module-history">
        <h3>Últimos Módulos Finalizados</h3>
        <div className="modules-list">
          <div className="module-item completed">
            <div className="module-check">✓</div>
            <div className="module-info">
              <div className="module-name">React Hooks Avançados</div>
              <div className="module-date">Concluído há 2 dias</div>
            </div>
            <div className="module-grade">9.0</div>
          </div>
          <div className="module-item completed">
            <div className="module-check">✓</div>
            <div className="module-info">
              <div className="module-name">API RESTful</div>
              <div className="module-date">Concluído há 5 dias</div>
            </div>
            <div className="module-grade">8.5</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningProgress;

