import React, { useState } from 'react';
import { BarChart3, Zap, Fuel, Users, Lightbulb, TrendingUp } from 'lucide-react';

// Import all dashboards
import IndusTowersDashboard from './IndusTowersDashboard';
import EnergyForecastDashboard from './EnergyForecastDashboard';
import DieselConsumptionDashboard from './DieselConsumptionDashboard';
import OperatorLevelDashboard from './OperatorLevelDashboard';
import EBConsumptionDashboard from './EBConsumptionDashboard';
import EnergyEfficiencyDashboard from './EnergyEfficiencyDashboard';

type DashboardView = 'pl' | 'forecast' | 'diesel' | 'operator' | 'eb' | 'efficiency';

function App() {
  const [activeView, setActiveView] = useState<DashboardView>('pl');

  const dashboards = [
    { id: 'pl' as const, label: 'P&L Dashboard', icon: BarChart3 },
    { id: 'forecast' as const, label: 'Energy Forecast', icon: Zap },
    { id: 'diesel' as const, label: 'Diesel Consumption', icon: Fuel },
    { id: 'operator' as const, label: 'Operator Level', icon: Users },
    { id: 'eb' as const, label: 'EB Consumption', icon: Lightbulb },
    { id: 'efficiency' as const, label: 'Energy Efficiency', icon: TrendingUp },
  ];

  const renderDashboard = () => {
    switch (activeView) {
      case 'pl':
        return <IndusTowersDashboard />;
      case 'forecast':
        return <EnergyForecastDashboard />;
      case 'diesel':
        return <DieselConsumptionDashboard />;
      case 'operator':
        return <OperatorLevelDashboard />;
      case 'eb':
        return <EBConsumptionDashboard />;
      case 'efficiency':
        return <EnergyEfficiencyDashboard />;
      default:
        return <IndusTowersDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1900px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img 
                src="/kie-logo.png" 
                alt="KiE Square" 
                className="h-12 w-auto"
              />
              <div className="border-l border-gray-300 h-10"></div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Indus Towers</h1>
                <p className="text-xs text-gray-600">Comprehensive Analytics Platform</p>
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
              {dashboards.map((dashboard) => {
                const Icon = dashboard.icon;
                return (
                  <button
                    key={dashboard.id}
                    onClick={() => setActiveView(dashboard.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                      activeView === dashboard.id
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden lg:inline">{dashboard.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div>
        {renderDashboard()}
      </div>
    </div>
  );
}

export default App;