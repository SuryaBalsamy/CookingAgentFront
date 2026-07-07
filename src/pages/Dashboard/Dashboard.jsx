import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout/DashboardLayout';
import WorkspaceCard from '../../components/WorkspaceCard/WorkspaceCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import ResultSection from '../../components/ResultSection/ResultSection';
import SkeletonResult from '../../components/ResultSection/SkeletonResult';
import { aiApi } from '../../api/client';
import './Dashboard.css';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [resultData, setResultData] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (data) => {
    setIsLoading(true);
    setError(null);
    setResultData(null);
    
    try {
      const ingredientsArray = data.ingredients.split('\n').map(i => i.trim()).filter(i => i);
      const response = await aiApi.analyze(ingredientsArray, data.dish);
      setResultData(response.recipes);
    } catch (err) {
      setError(err.message || "Failed to analyze ingredients. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      {/* Background Decorative Elements */}
      <div className="dashboard-bg-decorations">
        <img src="/assets/3d_tomato.png" alt="" className="decor decor-top-left" />
        <img src="/assets/3d_onion.png" alt="" className="decor decor-top-right" />
        <img src="/assets/3d_carrot.png" alt="" className="decor decor-bottom-left" />
        <span className="decor decor-bottom-right">🥄</span>
      </div>

      <div className="dashboard-container">
        
        {/* Welcome Section */}
        <header className="dashboard-header animate-fade-in">
          <div className="greeting-wrapper">
            <h1>Good Morning 👋</h1>
            <h2 className="welcome-back">Welcome back!</h2>
          </div>
          <p className="welcome-subtitle">
            What ingredients are available in your kitchen today?
          </p>
        </header>

        {/* Main AI Workspace Card */}
        <section className="dashboard-workspace-area">
          <WorkspaceCard onAnalyze={handleAnalyze} isLoading={isLoading} />
          {error && <div style={{ color: 'red', textAlign: 'center', marginTop: '1rem', background: 'rgba(255,0,0,0.1)', padding: '0.5rem', borderRadius: '8px' }}>{error}</div>}
        </section>

        {/* Results Area */}
        <section className="dashboard-results-area">
          {isLoading ? (
            <SkeletonResult />
          ) : resultData ? (
            <ResultSection recipes={resultData} />
          ) : (
            <EmptyState />
          )}
        </section>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
