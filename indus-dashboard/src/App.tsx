import React, { useState } from 'react';
import { BarChart3, Zap } from 'lucide-react';

// Import your two dashboards (you'll create these files)
import IndusTowersDashboard from './IndusTowersDashboard';
import EnergyForecastDashboard from './EnergyForecastDashboard';

function App() {
  const [activeView, setActiveView] = useState<'pl' | 'forecast'>('pl');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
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
                <p className="text-xs text-gray-600">Financial Analytics Platform</p>
              </div>
            </div>
            
            {/* Toggle Buttons */}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveView('pl')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeView === 'pl'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                P&L Dashboard
              </button>
              <button
                onClick={() => setActiveView('forecast')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeView === 'forecast'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Zap className="w-4 h-4" />
                Energy Forecast
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div>
        {activeView === 'pl' ? <IndusTowersDashboard /> : <EnergyForecastDashboard />}
      </div>
    </div>
  );
}

export default App;