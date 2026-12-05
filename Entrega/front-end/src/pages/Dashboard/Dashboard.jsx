import React from 'react';
import HeroSection from '../../components/Dashboard/HeroSection';
import MoodTracking from '../../components/Dashboard/MoodTracking';
import RewardsGamification from '../../components/Dashboard/RewardsGamification';
import CareerProjection from '../../components/Dashboard/CareerProjection';
import LearningProgress from '../../components/Dashboard/LearningProgress';
import AIInsights from '../../components/Dashboard/AIInsights';
import WellbeingCard from '../../components/Dashboard/WellbeingCard';
import Benchmarks from '../../components/Dashboard/Benchmarks';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <HeroSection />
      
      <div className="dashboard-grid">
        <div className="dashboard-section mood-section">
          <MoodTracking />
        </div>
        
        <div className="dashboard-section rewards-section">
          <RewardsGamification />
        </div>
        
        <div className="dashboard-section career-section">
          <CareerProjection />
        </div>
        
        <div className="dashboard-section progress-section">
          <LearningProgress />
        </div>
        
        <div className="dashboard-section insights-section">
          <AIInsights />
        </div>
        
        <div className="dashboard-section wellbeing-section">
          <WellbeingCard />
        </div>
        
        <div className="dashboard-section benchmarks-section">
          <Benchmarks />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

