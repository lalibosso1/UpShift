import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, ResponsiveContainer } from 'recharts';
import { TrendingUp, Filter } from 'lucide-react';
import './MoodTracking.css';

const MoodTracking = () => {
  const [filter, setFilter] = useState('semana'); // dia, semana, mes

  // Mock data - substitua por dados reais da API
  const moodData = [
    { dia: 'Seg', humor: 7, produtividade: 75 },
    { dia: 'Ter', humor: 8, produtividade: 85 },
    { dia: 'Qua', humor: 6, produtividade: 65 },
    { dia: 'Qui', humor: 9, produtividade: 90 },
    { dia: 'Sex', humor: 7, produtividade: 70 },
    { dia: 'Sáb', humor: 8, produtividade: 80 },
    { dia: 'Dom', humor: 7, produtividade: 75 },
  ];

  const averageMood = (moodData.reduce((acc, curr) => acc + curr.humor, 0) / moodData.length).toFixed(1);
  const correlation = 0.82; // Correlação calculada

  return (
    <div className="mood-tracking-card card">
      <div className="card-header">
        <h2>📊 Monitoramento de Humor</h2>
        <div className="filter-buttons">
          <button 
            className={filter === 'dia' ? 'active' : ''} 
            onClick={() => setFilter('dia')}
          >
            Dia
          </button>
          <button 
            className={filter === 'semana' ? 'active' : ''} 
            onClick={() => setFilter('semana')}
          >
            Semana
          </button>
          <button 
            className={filter === 'mes' ? 'active' : ''} 
            onClick={() => setFilter('mes')}
          >
            Mês
          </button>
        </div>
      </div>

      <div className="mood-stats">
        <div className="stat-item">
          <div className="stat-label">Média Emocional da Semana</div>
          <div className="stat-value">{averageMood}/10</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Correlação Humor × Produtividade</div>
          <div className="stat-value">{Math.round(correlation * 100)}%</div>
          <TrendingUp size={14} className="trend-icon" />
        </div>
      </div>

      <div className="mood-chart">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={moodData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dia" />
            <YAxis domain={[0, 10]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="humor" stroke="#50b2e0" strokeWidth={2} name="Humor" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="correlation-chart">
        <h3>Correlação Humor × Produtividade</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={moodData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dia" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="humor" fill="#50b2e0" name="Humor" />
            <Bar dataKey="produtividade" fill="#fbbf24" name="Produtividade (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mood-filters">
        <Filter size={16} />
        <button className="filter-tag">Dias Bons</button>
        <button className="filter-tag">Dias Médios</button>
        <button className="filter-tag">Dias Ruins</button>
      </div>
    </div>
  );
};

export default MoodTracking;

