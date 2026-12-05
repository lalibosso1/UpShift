import React from 'react';
import { TrendingUp, TrendingDown, Minus, BarChart3, Calendar } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Benchmarks.css';

const Benchmarks = () => {
  // Mock data - substitua por dados reais
  const weeklyComparison = [
    { semana: 'Sem 1', atual: 12, recomendado: 15 },
    { semana: 'Sem 2', atual: 15, recomendado: 15 },
    { semana: 'Sem 3', atual: 18, recomendado: 15 },
    { semana: 'Sem 4', atual: 14, recomendado: 15 },
    { semana: 'Sem 5', atual: 16, recomendado: 15 },
    { semana: 'Sem 6', atual: 16, recomendado: 15 },
  ];

  const emotionalMap = [
    { trilha: 'Início', humor: 7, progresso: 10 },
    { trilha: '25%', humor: 7.5, progresso: 25 },
    { trilha: '50%', humor: 8, progresso: 50 },
    { trilha: '75%', humor: 8.5, progresso: 75 },
    { trilha: 'Fim', humor: 9, progresso: 100 },
  ];

  const currentWeek = weeklyComparison[weeklyComparison.length - 1];
  const averageWeek = weeklyComparison.reduce((acc, curr) => acc + curr.atual, 0) / weeklyComparison.length;
  const recommended = 15;
  const variance = ((currentWeek.atual / recommended) * 100 - 100).toFixed(1);

  return (
    <div className="benchmarks-card card">
      <div className="card-header">
        <BarChart3 size={22} />
        <h2>Comparativos e Benchmarks</h2>
      </div>

      <div className="benchmark-summary">
        <div className="summary-item">
          <div className="summary-label">Seu Ritmo</div>
          <div className="summary-value">{currentWeek.atual}h/semana</div>
          <div className={`summary-trend ${parseFloat(variance) > 0 ? 'positive' : parseFloat(variance) < 0 ? 'negative' : 'neutral'}`}>
            {parseFloat(variance) > 0 ? (
              <>
                <TrendingUp size={14} />
                <span>+{Math.abs(variance)}% acima do recomendado</span>
              </>
            ) : parseFloat(variance) < 0 ? (
              <>
                <TrendingDown size={14} />
                <span>{Math.abs(variance)}% abaixo do recomendado</span>
              </>
            ) : (
              <>
                <Minus size={14} />
                <span>No ritmo recomendado</span>
              </>
            )}
          </div>
        </div>
        <div className="summary-item">
          <div className="summary-label">Ritmo Recomendado</div>
          <div className="summary-value">{recommended}h/semana</div>
        </div>
        <div className="summary-item">
          <div className="summary-label">Média Geral</div>
          <div className="summary-value">{averageWeek.toFixed(1)}h/semana</div>
        </div>
      </div>

      <div className="comparison-chart">
        <h3>Seu Ritmo x Ritmo Recomendado</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={weeklyComparison}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="semana" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="atual" stroke="#50b2e0" strokeWidth={2} name="Seu Ritmo" />
            <Line type="monotone" dataKey="recomendado" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Recomendado" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="weekly-comparison">
        <h3>Sua Semana Atual x Semanas Anteriores</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyComparison}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="semana" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="atual" fill="#50b2e0" name="Horas Estudadas" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="emotional-map">
        <h3>Mapa de Comportamento Emocional ao Longo da Trilha</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={emotionalMap}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="trilha" />
            <YAxis yAxisId="left" domain={[0, 10]} label={{ value: 'Humor', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" domain={[0, 100]} label={{ value: 'Progresso (%)', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="humor" stroke="#50b2e0" strokeWidth={2} name="Humor (0-10)" />
            <Line yAxisId="right" type="monotone" dataKey="progresso" stroke="#f59e0b" strokeWidth={2} name="Progresso (%)" />
          </LineChart>
        </ResponsiveContainer>
        <div className="emotional-insights">
          <p>💡 <strong>Insight:</strong> Seu humor melhorou progressivamente ao longo da trilha, indicando engajamento crescente.</p>
        </div>
      </div>

      <div className="benchmark-stats">
        <div className="stat-item">
          <Calendar size={18} />
          <div>
            <div className="stat-label">Melhor Semana</div>
            <div className="stat-value">
              {Math.max(...weeklyComparison.map(w => w.atual))}h
            </div>
          </div>
        </div>
        <div className="stat-item">
          <TrendingUp size={18} />
          <div>
            <div className="stat-label">Tendência</div>
            <div className="stat-value positive">Ascendente</div>
          </div>
        </div>
        <div className="stat-item">
          <BarChart3 size={18} />
          <div>
            <div className="stat-label">Consistência</div>
            <div className="stat-value">85%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benchmarks;

