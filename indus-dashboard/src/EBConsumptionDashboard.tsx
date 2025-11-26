import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, ComposedChart, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle, Zap, DollarSign, Clock, FileText, AlertTriangle } from 'lucide-react';

interface Filters {
  month: string;
  circle: string;
  operator: string;
  siteCategory: string;
}

const EBConsumptionDashboard: React.FC = () => {
  const [filters, setFilters] = useState({
    month: 'October 2025',
    circle: 'All',
    operator: 'All',
    siteCategory: 'All'
  });

  const operators = ['Airtel', 'VI', 'Jio', 'BSNL'];
  const circles = ['North', 'South', 'East', 'West', 'Central'];
  const siteCategories = ['Ground', 'Rooftop', 'IBS'];

  const ebDataByCircle = useMemo(() => {
    return {
      'North': { consumption: 5100000, cost: 43350000, costPerKwh: 8.5, availability: 92, utilization: 60, efficiencyIndex: 89, variance: 4.2, sites: 1250, billingAccuracy: 96.5, penaltyAmount: 125000 },
      'South': { consumption: 4600000, cost: 39100000, costPerKwh: 8.5, availability: 78, utilization: 50, efficiencyIndex: 75, variance: 15.3, sites: 1180, billingAccuracy: 92.1, penaltyAmount: 285000 },
      'East': { consumption: 3900000, cost: 33150000, costPerKwh: 8.5, availability: 82, utilization: 50, efficiencyIndex: 81, variance: 9.7, sites: 980, billingAccuracy: 94.2, penaltyAmount: 195000 },
      'West': { consumption: 5785000, cost: 49192500, costPerKwh: 8.5, availability: 94, utilization: 65, efficiencyIndex: 92, variance: 2.8, sites: 1450, billingAccuracy: 97.8, penaltyAmount: 85000 },
      'Central': { consumption: 3575000, cost: 30387500, costPerKwh: 8.5, availability: 85, utilization: 55, efficiencyIndex: 84, variance: 6.5, sites: 890, billingAccuracy: 95.3, penaltyAmount: 145000 }
    };
  }, []);

  const kpiData = useMemo(() => {
    const circleValues = Object.values(ebDataByCircle);
    return {
      totalConsumption: circleValues.reduce((sum, c) => sum + c.consumption, 0),
      totalCost: circleValues.reduce((sum, c) => sum + c.cost, 0),
      avgCostPerKwh: (circleValues.reduce((sum, c) => sum + c.costPerKwh, 0) / circleValues.length).toFixed(2),
      avgAvailability: Math.round(circleValues.reduce((sum, c) => sum + c.availability, 0) / circleValues.length),
      avgUtilization: Math.round(circleValues.reduce((sum, c) => sum + c.utilization, 0) / circleValues.length),
      avgEfficiency: Math.round(circleValues.reduce((sum, c) => sum + c.efficiencyIndex, 0) / circleValues.length),
      avgVariance: (circleValues.reduce((sum, c) => sum + c.variance, 0) / circleValues.length).toFixed(1),
      totalSites: circleValues.reduce((sum, c) => sum + c.sites, 0),
      avgBillingAccuracy: (circleValues.reduce((sum, c) => sum + c.billingAccuracy, 0) / circleValues.length).toFixed(1),
      totalPenalty: circleValues.reduce((sum, c) => sum + c.penaltyAmount, 0)
    };
  }, [ebDataByCircle]);

  const circleData = circles.map(circle => ({
    circle,
    consumption: ebDataByCircle[circle].consumption,
    cost: ebDataByCircle[circle].cost,
    availability: ebDataByCircle[circle].availability
  }));

  const trendData = [
    { month: 'Apr', consumption: 21500000, cost: 182750000, availability: 84 },
    { month: 'May', consumption: 22200000, cost: 188700000, availability: 85 },
    { month: 'Jun', consumption: 21800000, cost: 185300000, availability: 86 },
    { month: 'Jul', consumption: 22500000, cost: 191250000, availability: 87 },
    { month: 'Aug', consumption: 22800000, cost: 193800000, availability: 86 },
    { month: 'Sep', consumption: 22400000, cost: 190400000, availability: 88 },
    { month: 'Oct', consumption: kpiData.totalConsumption, cost: kpiData.totalCost, availability: kpiData.avgAvailability }
  ];

  const rateVarianceData = circles.map(circle => ({
    circle,
    actualRate: ebDataByCircle[circle].costPerKwh,
    expectedRate: 8.0
  }));

  const availabilityUtilizationData = circles.map(circle => ({
    circle,
    availability: ebDataByCircle[circle].availability,
    utilization: ebDataByCircle[circle].utilization,
    efficiency: ebDataByCircle[circle].efficiencyIndex
  }));

  const inefficientSites = Array.from({ length: 25 }, (_, i) => ({
    site: `SITE-EB-${3000 + i}`,
    circle: circles[Math.floor(Math.random() * circles.length)],
    costPerKwh: Math.random() * 3 + 8,
    availability: Math.random() * 40 + 50,
    variance: Math.random() * 25 + 5
  })).sort((a, b) => b.variance - a.variance);

  const billingAccuracyData = circles.map(circle => ({
    circle,
    accuracy: ebDataByCircle[circle].billingAccuracy,
    penalty: ebDataByCircle[circle].penaltyAmount
  }));

  const scenarioData = [
    { scenario: 'Current', cost: kpiData.totalCost, utilization: kpiData.avgUtilization, savings: 0 },
    { scenario: 'Availability +5%', cost: kpiData.totalCost * 0.96, utilization: kpiData.avgUtilization + 3, savings: kpiData.totalCost * 0.04 },
    { scenario: 'Billing Accuracy +5%', cost: kpiData.totalCost * 0.98, utilization: kpiData.avgUtilization, savings: kpiData.totalCost * 0.02 },
    { scenario: 'Rate Optimization', cost: kpiData.totalCost * 0.93, utilization: kpiData.avgUtilization + 5, savings: kpiData.totalCost * 0.07 },
    { scenario: 'Combined', cost: kpiData.totalCost * 0.88, utilization: kpiData.avgUtilization + 10, savings: kpiData.totalCost * 0.12 }
  ];

  const costBreakdown = [
    { component: 'Energy Charges', amount: kpiData.totalCost * 0.70, percentage: 70 },
    { component: 'Fixed Charges', amount: kpiData.totalCost * 0.15, percentage: 15 },
    { component: 'Demand Charges', amount: kpiData.totalCost * 0.10, percentage: 10 },
    { component: 'Penalties', amount: kpiData.totalPenalty, percentage: (kpiData.totalPenalty / kpiData.totalCost * 100).toFixed(1) },
    { component: 'Taxes & Other', amount: kpiData.totalCost * 0.05 - kpiData.totalPenalty, percentage: (5 - (kpiData.totalPenalty / kpiData.totalCost * 100)).toFixed(1) }
  ];

  const formatNumber = (value) => {
    if (value >= 10000000) return `${(value / 10000000).toFixed(2)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(2)}L`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toFixed(0);
  };

  const formatCurrency = (value) => `₹${formatNumber(value)}`;

  const getVarianceColor = (variance) => {
    if (variance < 5) return 'text-green-600 bg-green-50';
    if (variance < 10) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getAvailabilityColor = (availability) => {
    if (availability >= 90) return 'text-green-600 bg-green-50';
    if (availability >= 80) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 p-6">
      <div className="max-w-[1900px] mx-auto space-y-6">
        
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">EB Consumption Dashboard</h1>
              <p className="text-slate-600 mt-1">Electricity Board Usage, Cost Analysis & Billing Performance</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-600">Reporting Period</div>
              <div className="text-lg font-semibold text-slate-800">{filters.month}</div>
              <div className="text-xs text-slate-500 mt-1">EB Supply Monitoring System</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">Dashboard Filters</h3>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Month</label>
              <select value={filters.month} onChange={(e) => setFilters({...filters, month: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500">
                <option>October 2025</option>
                <option>September 2025</option>
                <option>August 2025</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Circle</label>
              <select value={filters.circle} onChange={(e) => setFilters({...filters, circle: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500">
                <option>All</option>
                {circles.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Operator</label>
              <select value={filters.operator} onChange={(e) => setFilters({...filters, operator: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500">
                <option>All</option>
                {operators.map(op => <option key={op}>{op}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Site Category</label>
              <select value={filters.siteCategory} onChange={(e) => setFilters({...filters, siteCategory: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500">
                <option>All</option>
                {siteCategories.map(cat => <option key={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total EB Consumption</span>
              <Zap className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatNumber(kpiData.totalConsumption)} kWh</div>
            <div className="text-xs opacity-75">{kpiData.totalSites} sites monitored</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total EB Cost</span>
              <DollarSign className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatCurrency(kpiData.totalCost)}</div>
            <div className="text-xs opacity-75">Cost/kWh: ₹{kpiData.avgCostPerKwh}</div>
          </div>
          <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">EB Availability</span>
              <Clock className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{kpiData.avgAvailability}%</div>
            <div className="text-xs opacity-75">Average across circles</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">EB Utilization</span>
              <TrendingUp className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{kpiData.avgUtilization}%</div>
            <div className="text-xs opacity-75">Target: 70%</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Billing Accuracy</span>
              <FileText className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{kpiData.avgBillingAccuracy}%</div>
            <div className="text-xs opacity-75">Penalties: {formatCurrency(kpiData.totalPenalty)}</div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-emerald-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Efficiency Index</div>
                <div className="text-2xl font-bold text-slate-800">{kpiData.avgEfficiency}</div>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Avg Cost per kWh</div>
                <div className="text-2xl font-bold text-slate-800">₹{kpiData.avgCostPerKwh}</div>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Avg Variance</div>
                <div className="text-2xl font-bold text-orange-600">{kpiData.avgVariance}%</div>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Total Penalties</div>
                <div className="text-2xl font-bold text-red-600">{formatCurrency(kpiData.totalPenalty)}</div>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly EB Consumption & Cost Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={trendData}>
                <defs>
                  <linearGradient id="consumptionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatNumber} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip formatter={(val, name) => name === 'availability' ? `${val}%` : name === 'consumption' ? `${formatNumber(val)} kWh` : formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Area yAxisId="left" type="monotone" dataKey="consumption" fill="url(#consumptionGradient)" stroke="#10b981" strokeWidth={2} name="Consumption" />
                <Bar yAxisId="left" dataKey="cost" fill="#3b82f6" name="Cost" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="availability" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} name="Availability %" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">EB Availability vs Utilization by Circle</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="availability" name="EB Availability" unit="%" tick={{ fill: '#64748b', fontSize: 12 }} domain={[70, 100]} />
                <YAxis dataKey="utilization" name="EB Utilization" unit="%" tick={{ fill: '#64748b', fontSize: 12 }} domain={[40, 70]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-lg">
                        <p className="font-semibold text-slate-800">{payload[0].payload.circle}</p>
                        <p className="text-xs text-slate-600">Availability: {payload[0].payload.availability}%</p>
                        <p className="text-xs text-slate-600">Utilization: {payload[0].payload.utilization}%</p>
                        <p className="text-xs text-slate-600">Efficiency: {payload[0].payload.efficiency}</p>
                      </div>
                    );
                  }
                  return null;
                }} />
                <Scatter name="Circles" data={availabilityUtilizationData} fill="#10b981">
                  {availabilityUtilizationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.efficiency >= 85 ? '#10b981' : entry.efficiency >= 75 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">EB Consumption & Cost by Circle</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={circleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="circle" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatNumber} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip formatter={(val, name) => name === 'availability' ? `${val}%` : name === 'consumption' ? `${formatNumber(val)} kWh` : formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar yAxisId="left" dataKey="consumption" fill="#10b981" name="Consumption (kWh)" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="left" dataKey="cost" fill="#3b82f6" name="Cost (₹)" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="availability" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} name="Availability %" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">EB Rate Variance Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rateVarianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="circle" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} domain={[7, 9]} />
                <Tooltip formatter={(val, name) => `₹${val}`} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="expectedRate" fill="#94a3b8" name="Expected Rate (₹/kWh)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="actualRate" fill="#f59e0b" name="Actual Rate (₹/kWh)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">EB Cost Component Breakdown</h3>
            <div className="space-y-4">
              {costBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-700">{item.component}</span>
                    <span className="text-sm font-bold text-slate-800">{formatCurrency(item.amount)} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500" style={{ width: `${item.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-slate-800">Total EB Cost</span>
                <span className="text-base font-bold text-emerald-600">{formatCurrency(kpiData.totalCost)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Billing Accuracy & Penalties by Circle</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={billingAccuracyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="circle" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} domain={[90, 100]} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatCurrency} />
                <Tooltip formatter={(val, name) => name === 'accuracy' ? `${val}%` : formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar yAxisId="left" dataKey="accuracy" fill="#10b981" name="Billing Accuracy %" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="penalty" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 5 }} name="Penalty Amount (₹)" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 25 Sites with High EB Variance</h3>
            <div className="overflow-y-auto max-h-96">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Site</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Circle</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Cost/kWh</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Availability</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Variance</th>
                  </tr>
                </thead>
                <tbody>
                  {inefficientSites.map((site, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-800">{site.site}</td>
                      <td className="px-3 py-2 text-slate-600">{site.circle}</td>
                      <td className="px-3 py-2 text-right text-orange-600 font-semibold">₹{site.costPerKwh.toFixed(2)}</td>
                      <td className="px-3 py-2 text-right">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getAvailabilityColor(site.availability)}`}>
                          {site.availability.toFixed(0)}%
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getVarianceColor(site.variance)}`}>
                          {site.variance.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">EB Efficiency Gain Scenarios</h3>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={scenarioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="scenario" tick={{ fill: '#64748b', fontSize: 11 }} angle={-15} textAnchor="end" height={80} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatCurrency} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip formatter={(val, name) => (name === 'utilization' ? `${val}%` : formatCurrency(val))} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar yAxisId="left" dataKey="cost" fill="#3b82f6" name="Total Cost" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="left" dataKey="savings" fill="#10b981" name="Potential Savings" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="utilization" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} name="Utilization %" />
              </ComposedChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                <span className="font-bold">Maximum Potential:</span> Combined scenario shows 
                <span className="font-bold text-green-600"> {formatCurrency(scenarioData[4].savings)} (12%)</span> cost reduction with improved availability and billing accuracy
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 shadow-sm border border-emerald-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-emerald-600" />
            Root Cause Analysis & Corrective Actions
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Key Issues Identified:</p>
              <p>• <span className="font-semibold text-red-600">Low EB Availability:</span> South & East circles at {ebDataByCircle.South.availability}% and {ebDataByCircle.East.availability}% vs target 90%</p>
              <p>• <span className="font-semibold text-orange-600">High Cost Variance:</span> Average variance of {kpiData.avgVariance}% indicates billing and metering issues</p>
              <p>• <span className="font-semibold text-yellow-600">Billing Penalties:</span> Total penalties of {formatCurrency(kpiData.totalPenalty)} due to late payments and power factor issues</p>
              <p>• <span className="font-semibold text-purple-600">Meter Discrepancies:</span> {(100 - parseFloat(kpiData.avgBillingAccuracy)).toFixed(1)}% billing inaccuracy affecting cost management</p>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Recommended Actions:</p>
              <p>• <span className="font-semibold text-green-600">EB Coordination:</span> Engage with electricity boards to improve supply reliability - potential {formatCurrency(scenarioData[1].savings)} monthly savings</p>
              <p>• <span className="font-semibold text-blue-600">Meter Validation:</span> Implement automated meter reading validation to improve billing accuracy to 98%</p>
              <p>• <span className="font-semibold text-indigo-600">Rate Negotiation:</span> Negotiate better tariff rates in high-cost circles - target 5% rate reduction</p>
              <p>• <span className="font-semibold text-teal-600">Penalty Reduction:</span> Improve power factor correction and timely payment to reduce penalties by 70%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 text-center">
          <p className="text-xs text-slate-600">
            EB Consumption Dashboard v1.0 | Prepared by: KiE Square Analytics | Client: Indus Towers Limited
          </p>
        </div>

      </div>
    </div>
  );
};

export default EBConsumptionDashboard;