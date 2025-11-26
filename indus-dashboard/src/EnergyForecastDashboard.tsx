import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart, Cell, PieChart, Pie, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, Target, Zap, Brain, DollarSign, Activity, Calendar, Filter } from 'lucide-react';

// Generate realistic mock data
const generateForecastData = () => {
  const months = ['Apr-24', 'May-24', 'Jun-24', 'Jul-24', 'Aug-24', 'Sep-24', 'Oct-24', 'Nov-24', 'Dec-24', 'Jan-25', 'Feb-25', 'Mar-25'];
  return months.map((month, i) => {
    const trend = 85000000 + i * 2500000;
    const seasonality = Math.sin(i * Math.PI / 6) * 5000000;
    const noise = (Math.random() - 0.5) * 3000000;
    const actual = i < 8 ? trend + seasonality + noise : null;
    const forecast = trend + seasonality + (Math.random() - 0.5) * 2000000;
    const cost = forecast * 0.72 + (Math.random() - 0.5) * 3000000;
    
    return {
      month,
      actual,
      forecast,
      cost,
      revenue: forecast,
      margin: ((forecast - cost) / forecast) * 100,
      lowerBound: forecast * 0.92,
      upperBound: forecast * 1.08,
      variance: actual ? ((forecast - actual) / actual) * 100 : null
    };
  });
};

const generateOperatorData = () => [
  { operator: 'Airtel', model: 'Pass-through', revenue: 42500000, forecast: 44200000, variance: 4.0, accuracy: 96.2, color: '#ef4444' },
  { operator: 'Vi', model: 'Pass-through', revenue: 28300000, forecast: 29100000, variance: 2.8, accuracy: 97.5, color: '#f59e0b' },
  { operator: 'RJio', model: 'Fixed Charge', revenue: 31800000, forecast: 32400000, variance: 1.9, accuracy: 98.3, color: '#3b82f6' },
  { operator: 'BSNL', model: 'Fixed Charge', revenue: 12400000, forecast: 12800000, variance: 3.2, accuracy: 96.8, color: '#10b981' }
];

const generateCostBreakdown = () => [
  { source: 'EB Cost', amount: 58400000, percentage: 68.5, forecast: 60200000, color: '#8b5cf6' },
  { source: 'DG Cost', amount: 21300000, percentage: 25.0, forecast: 22100000, color: '#ec4899' },
  { source: 'Solar Cost', amount: 5500000, percentage: 6.5, forecast: 5800000, color: '#14b8a6' }
];

const generateCircleData = () => {
  const circles = ['Mumbai', 'Delhi', 'Karnataka', 'Tamil Nadu', 'UP East', 'UP West', 'Gujarat', 'Maharashtra', 'Kolkata', 'Rajasthan', 'MP', 'Punjab'];
  return circles.map(circle => ({
    circle,
    revenue: 8000000 + Math.random() * 6000000,
    cost: 6000000 + Math.random() * 4000000,
    margin: 15 + Math.random() * 15,
    accuracy: 93 + Math.random() * 6,
    variance: (Math.random() - 0.5) * 8,
    sites: Math.floor(800 + Math.random() * 1200)
  }));
};

const generateFeatureImportance = () => [
  { feature: 'DCEM Ratio', importance: 0.28, color: '#8b5cf6' },
  { feature: 'Historical Consumption', importance: 0.24, color: '#ec4899' },
  { feature: 'Tariff Rate', importance: 0.18, color: '#3b82f6' },
  { feature: 'Equipment Addition', importance: 0.12, color: '#14b8a6' },
  { feature: 'Seasonal Pattern', importance: 0.10, color: '#f59e0b' },
  { feature: 'Operational Logs', importance: 0.08, color: '#10b981' }
];

const generatePredictionsTable = () => {
  const circles = ['Mumbai', 'Delhi', 'Karnataka', 'Tamil Nadu', 'UP East', 'UP West', 'Gujarat', 'Maharashtra'];
  return circles.map((circle, i) => {
    const actual = 8000000 + Math.random() * 5000000;
    const predicted = actual * (0.95 + Math.random() * 0.1);
    const error = ((predicted - actual) / actual) * 100;
    const isAnomaly = Math.random() < 0.1;
    
    return {
      id: `CIR-${i + 1}`,
      circle,
      actual,
      predicted,
      error,
      confidence: 92 + Math.random() * 7,
      anomaly: isAnomaly,
      recommendation: error > 10 ? 'Review tariff mapping' : error > 5 ? 'Check consumption patterns' : 'Within normal range'
    };
  });
};

const generateScenarioData = () => {
  const months = ['Oct-24', 'Nov-24', 'Dec-24', 'Jan-25', 'Feb-25', 'Mar-25'];
  return months.map((month, i) => ({
    month,
    best: 95000000 + i * 3000000 + Math.random() * 2000000,
    likely: 88000000 + i * 2500000 + Math.random() * 1500000,
    worst: 82000000 + i * 2000000 + Math.random() * 1000000
  }));
};

const EnergyForecastDashboard = () => {
  const [filters, setFilters] = useState({
    dateRange: 'FY25',
    circle: 'All Circles',
    operator: 'All Operators',
    energyType: 'All',
    model: 'Prophet + GBR Ensemble',
    scenario: 'Most Likely',
    confidence: 95
  });

  const forecastData = useMemo(() => generateForecastData(), []);
  const operatorData = useMemo(() => generateOperatorData(), []);
  const costBreakdown = useMemo(() => generateCostBreakdown(), []);
  const circleData = useMemo(() => generateCircleData(), []);
  const featureImportance = useMemo(() => generateFeatureImportance(), []);
  const predictionsTable = useMemo(() => generatePredictionsTable(), []);
  const scenarioData = useMemo(() => generateScenarioData(), []);

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
    return `₹${value.toFixed(0)}`;
  };

  const formatNumber = (value, decimals = 2) => {
    return value?.toFixed(decimals) || 'N/A';
  };

  const getErrorColor = (error) => {
    const absError = Math.abs(error);
    if (absError > 20) return 'bg-red-100 text-red-800';
    if (absError > 10) return 'bg-orange-100 text-orange-800';
    return 'bg-green-100 text-green-800';
  };

  const totalRevenue = operatorData.reduce((sum, op) => sum + op.forecast, 0);
  const totalCost = costBreakdown.reduce((sum, cost) => sum + cost.forecast, 0);
  const marginPercent = ((totalRevenue - totalCost) / totalRevenue) * 100;
  const avgAccuracy = operatorData.reduce((sum, op) => sum + op.accuracy, 0) / operatorData.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Energy P&L Forecast
              </h1>
              <p className="text-gray-600 mt-1">Indus Towers - Revenue & Cost Prediction System</p>
            </div>
            <div className="flex items-center gap-3">
              <Brain className="w-10 h-10 text-indigo-600" />
              <div className="text-right">
                <div className="text-sm text-gray-500">ML Model Active</div>
                <div className="text-lg font-semibold text-indigo-600">{filters.model}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-800">Filters & Controls</h2>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.dateRange}
                onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
              >
                <option>FY25</option>
                <option>FY24</option>
                <option>Q4 FY25</option>
                <option>Q3 FY25</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Circle</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.circle}
                onChange={(e) => setFilters({...filters, circle: e.target.value})}
              >
                <option>All Circles</option>
                <option>Mumbai</option>
                <option>Delhi</option>
                <option>Karnataka</option>
                <option>Tamil Nadu</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Operator</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.operator}
                onChange={(e) => setFilters({...filters, operator: e.target.value})}
              >
                <option>All Operators</option>
                <option>Airtel</option>
                <option>Vi</option>
                <option>RJio</option>
                <option>BSNL</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Energy Type</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.energyType}
                onChange={(e) => setFilters({...filters, energyType: e.target.value})}
              >
                <option>All</option>
                <option>EB</option>
                <option>DG</option>
                <option>Solar</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ML Model</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.model}
                onChange={(e) => setFilters({...filters, model: e.target.value})}
              >
                <option>Prophet + GBR Ensemble</option>
                <option>SARIMAX</option>
                <option>LSTM Deep Learning</option>
                <option>ARIMA</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Scenario</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={filters.scenario}
                onChange={(e) => setFilters({...filters, scenario: e.target.value})}
              >
                <option>Most Likely</option>
                <option>Best Case</option>
                <option>Worst Case</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confidence Interval: {filters.confidence}%
              </label>
              <input 
                type="range" 
                min="80" 
                max="99" 
                value={filters.confidence}
                onChange={(e) => setFilters({...filters, confidence: parseInt(e.target.value)})}
                className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-sm font-medium">Revenue Forecast</p>
                <p className="text-3xl font-bold mt-2">{formatCurrency(totalRevenue)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+4.2% vs Actual</span>
                </div>
              </div>
              <DollarSign className="w-12 h-12 opacity-20" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Cost Forecast</p>
                <p className="text-3xl font-bold mt-2">{formatCurrency(totalCost)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+2.8% vs Actual</span>
                </div>
              </div>
              <Activity className="w-12 h-12 opacity-20" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Energy Margin</p>
                <p className="text-3xl font-bold mt-2">{marginPercent.toFixed(2)}%</p>
                <div className="flex items-center gap-2 mt-2">
                  <Target className="w-4 h-4" />
                  <span className="text-sm">Target: 28% by FY28</span>
                </div>
              </div>
              <Zap className="w-12 h-12 opacity-20" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Forecast Accuracy</p>
                <p className="text-3xl font-bold mt-2">{avgAccuracy.toFixed(1)}%</p>
                <div className="flex items-center gap-2 mt-2">
                  <Brain className="w-4 h-4" />
                  <span className="text-sm">Model: {filters.model.split(' ')[0]}</span>
                </div>
              </div>
              <TrendingUp className="w-12 h-12 opacity-20" />
            </div>
          </div>
        </div>

        {/* Additional KPI Cards Row */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Variance Alert Count</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">3</p>
                <div className="flex items-center gap-2 mt-2 text-orange-600">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-sm">Beyond ±5% threshold</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Data Quality Score</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">94.3%</p>
                <div className="flex items-center gap-2 mt-2 text-green-600">
                  <Target className="w-4 h-4" />
                  <span className="text-sm">Excellent coverage</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Model R² Score</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">0.9247</p>
                <div className="flex items-center gap-2 mt-2 text-indigo-600">
                  <Brain className="w-4 h-4" />
                  <span className="text-sm">High predictive power</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">MAPE (Accuracy)</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">3.72%</p>
                <div className="flex items-center gap-2 mt-2 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">Low error rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-2 gap-6">
          
          {/* Revenue vs Cost Forecast with Confidence Intervals */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue vs Cost Forecast with {filters.confidence}% Confidence Interval</h3>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={forecastData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(val) => formatCurrency(val)} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Area type="monotone" dataKey="upperBound" stroke="none" fill="#8b5cf6" fillOpacity={0.1} name="Upper Bound" />
                <Area type="monotone" dataKey="lowerBound" stroke="none" fill="#8b5cf6" fillOpacity={0.1} name="Lower Bound" />
                <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} name="Actual Revenue" />
                <Line type="monotone" dataKey="forecast" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', r: 4 }} strokeDasharray="5 5" name="Forecasted Revenue" />
                <Line type="monotone" dataKey="cost" stroke="#ec4899" strokeWidth={2} dot={{ fill: '#ec4899', r: 4 }} name="Cost Forecast" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Operator-wise Revenue Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Operator-wise Revenue Forecast</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={operatorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="operator" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(val) => formatCurrency(val)} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="revenue" name="Actual Revenue" radius={[8, 8, 0, 0]}>
                  {operatorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
                <Bar dataKey="forecast" name="Forecasted Revenue" radius={[8, 8, 0, 0]} fillOpacity={0.6}>
                  {operatorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Energy Cost Composition */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Energy Cost Composition (EB/DG/Solar)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={costBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ source, percentage }) => `${source}: ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {costBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {costBreakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm font-medium">{item.source}</span>
                  </div>
                  <span className="text-sm font-semibold">{formatCurrency(item.forecast)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Importance */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Feature Importance (Model Drivers)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={featureImportance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" tickFormatter={(val) => `${(val * 100).toFixed(0)}%`} />
                <YAxis dataKey="feature" type="category" stroke="#6b7280" width={150} />
                <Tooltip 
                  formatter={(value) => `${(value * 100).toFixed(1)}%`}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Bar dataKey="importance" radius={[0, 8, 8, 0]}>
                  {featureImportance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Forecast vs Actual Variance */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Forecast vs Actual Variance Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={forecastData.filter(d => d.actual)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                  formatter={(value) => `${value?.toFixed(2)}%`}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="variance" name="Variance %" radius={[8, 8, 0, 0]}>
                  {forecastData.filter(d => d.actual).map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={Math.abs(entry.variance) > 5 ? '#ef4444' : Math.abs(entry.variance) > 2 ? '#f59e0b' : '#10b981'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Scenario Analysis */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Scenario Analysis: Best / Most Likely / Worst Case</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={scenarioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(val) => formatCurrency(val)} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Line type="monotone" dataKey="best" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 3 }} name="Best Case" />
                <Line type="monotone" dataKey="likely" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} name="Most Likely" />
                <Line type="monotone" dataKey="worst" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 3 }} name="Worst Case" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Circle Performance Heatmap */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100 col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Circle-Level Performance Overview</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Circle</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Revenue</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Cost</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Margin %</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Accuracy</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Variance</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Sites</th>
                  </tr>
                </thead>
                <tbody>
                  {circleData.slice(0, 8).map((circle, idx) => (
                    <tr key={idx} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{circle.circle}</td>
                      <td className="px-4 py-3 text-sm text-right text-gray-700">{formatCurrency(circle.revenue)}</td>
                      <td className="px-4 py-3 text-sm text-right text-gray-700">{formatCurrency(circle.cost)}</td>
                      <td className="px-4 py-3 text-sm text-right">
                        <span className={`inline-flex px-2 py-1 rounded ${circle.margin > 25 ? 'bg-green-100 text-green-800' : circle.margin > 20 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                          {circle.margin.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-right text-gray-700">{circle.accuracy.toFixed(1)}%</td>
                      <td className="px-4 py-3 text-sm text-right">
                        <span className={`inline-flex px-2 py-1 rounded ${Math.abs(circle.variance) > 5 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                          {circle.variance > 0 ? '+' : ''}{circle.variance.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-right text-gray-700">{circle.sites}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Predictions Table */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Detailed Circle Predictions with Error Analysis</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Circle</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Actual</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Predicted</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Error %</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Confidence</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Anomaly</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {predictionsTable.map((row, idx) => (
                  <tr key={idx} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{row.circle}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">{formatCurrency(row.actual)}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">{formatCurrency(row.predicted)}</td>
                    <td className="px-4 py-3 text-sm text-right">
                      <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${getErrorColor(row.error)}`}>
                        {row.error > 0 ? '+' : ''}{row.error.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">{row.confidence.toFixed(1)}%</td>
                    <td className="px-4 py-3 text-center">
                      {row.anomaly ? (
                        <AlertTriangle className="w-5 h-5 text-red-500 mx-auto" />
                      ) : (
                        <span className="text-green-500">✓</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{row.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Model Performance Panel */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Regression Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">R² Score</span>
                <span className="text-lg font-bold text-indigo-600">0.9247</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">RMSE</span>
                <span className="text-lg font-bold text-indigo-600">₹2.34Cr</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MAE</span>
                <span className="text-lg font-bold text-indigo-600">₹1.87Cr</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Adj R²</span>
                <span className="text-lg font-bold text-indigo-600">0.9183</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Time Series Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">MAPE</span>
                <span className="text-lg font-bold text-purple-600">3.72%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">sMAPE</span>
                <span className="text-lg font-bold text-purple-600">3.58%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Forecast Bias</span>
                <span className="text-lg font-bold text-purple-600">+1.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Tracking Signal</span>
                <span className="text-lg font-bold text-purple-600">2.3</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Baseline Comparison</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">vs Last Year</span>
                <span className="text-lg font-bold text-green-600">+18.4%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">vs Naive Model</span>
                <span className="text-lg font-bold text-green-600">+42.7%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">vs Moving Avg</span>
                <span className="text-lg font-bold text-green-600">+31.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Improvement</span>
                <span className="text-lg font-bold text-green-600">Superior</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Insights Panel */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600" />
            AI-Generated Insights & Recommendations
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Revenue Trend Positive</h4>
                  <p className="text-sm text-gray-600">
                    Airtel and RJio showing consistent 4%+ growth. Pass-through model recovering well with DCEM optimization.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Variance Alert: 3 Circles</h4>
                  <p className="text-sm text-gray-600">
                    Mumbai, Karnataka, and UP East exceed ±5% variance threshold. Review tariff mapping and consumption patterns.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Margin Improvement Opportunity</h4>
                  <p className="text-sm text-gray-600">
                    Current margin at 26.8%. DG cost optimization could add 0.8% margin towards FY28 target of 28%.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-purple-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Model Performance Excellent</h4>
                  <p className="text-sm text-gray-600">
                    Prophet + GBR Ensemble achieving 97.2% accuracy with 3.72% MAPE. Confidence intervals stable at 95%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Quality Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-indigo-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Data Quality & Completeness</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">OBRM Coverage</div>
              <div className="text-2xl font-bold text-gray-800">98.2%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.2%' }}></div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">DCEM Coverage</div>
              <div className="text-2xl font-bold text-gray-800">96.7%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '96.7%' }}></div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">EB Billing Coverage</div>
              <div className="text-2xl font-bold text-gray-800">91.4%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '91.4%' }}></div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Overall Quality</div>
              <div className="text-2xl font-bold text-gray-800">94.3%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '94.3%' }}></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EnergyForecastDashboard;