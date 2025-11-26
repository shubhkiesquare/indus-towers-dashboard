import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ComposedChart, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp, TrendingDown, AlertCircle, DollarSign, Zap, Target, Activity, FileText } from 'lucide-react';

interface Filters {
  month: string;
  circle: string;
  energySource: string;
  siteType: string;
}

const OperatorLevelDashboard: React.FC = () => {
  const [filters, setFilters] = useState({
    month: 'October 2025',
    circle: 'All',
    energySource: 'All',
    siteType: 'All'
  });

  const operators = ['Airtel', 'VI', 'Jio', 'BSNL'];
  const circles = ['North', 'South', 'East', 'West', 'Central'];
  const models = { 'Airtel': 'PTM', 'VI': 'PTM', 'Jio': 'FCM', 'BSNL': 'FCM' };
  const energySources = ['EB', 'DG', 'Solar', 'Battery Bank'];

  const operatorData = useMemo(() => {
    return {
      'Airtel': {
        model: 'PTM', totalConsumption: 12500000, ebConsumption: 7500000, dgConsumption: 3750000, solarConsumption: 875000, bbConsumption: 375000,
        totalCost: 105000000, revenue: 120000000, margin: 15000000, marginPercent: 12.5, efficiencyIndex: 87, costPerKwh: 8.4, sites: 3200,
        billingVariance: 3.2, provisionGap: 2500000, ebShare: 60, dgRunHours: 1825, avgRecoveryRate: 96
      },
      'VI': {
        model: 'PTM', totalConsumption: 9800000, ebConsumption: 4900000, dgConsumption: 3920000, solarConsumption: 686000, bbConsumption: 294000,
        totalCost: 87500000, revenue: 98000000, margin: 10500000, marginPercent: 10.7, efficiencyIndex: 78, costPerKwh: 8.9, sites: 2450,
        billingVariance: 5.8, provisionGap: 3800000, ebShare: 50, dgRunHours: 1960, avgRecoveryRate: 89
      },
      'Jio': {
        model: 'FCM', totalConsumption: 11200000, ebConsumption: 7280000, dgConsumption: 2800000, solarConsumption: 896000, bbConsumption: 224000,
        totalCost: 92400000, revenue: 110000000, margin: 17600000, marginPercent: 16.0, efficiencyIndex: 91, costPerKwh: 8.25, sites: 2980,
        billingVariance: 2.5, provisionGap: 1800000, ebShare: 65, dgRunHours: 1400, avgRecoveryRate: 98
      },
      'BSNL': {
        model: 'FCM', totalConsumption: 7400000, ebConsumption: 4070000, dgConsumption: 2590000, solarConsumption: 518000, bbConsumption: 222000,
        totalCost: 65800000, revenue: 74000000, margin: 8200000, marginPercent: 11.1, efficiencyIndex: 82, costPerKwh: 8.9, sites: 1850,
        billingVariance: 4.5, provisionGap: 2100000, ebShare: 55, dgRunHours: 1294, avgRecoveryRate: 92
      }
    };
  }, []);

  const kpiData = useMemo(() => {
    const ops = Object.values(operatorData);
    return {
      totalConsumption: ops.reduce((sum, op) => sum + op.totalConsumption, 0),
      totalCost: ops.reduce((sum, op) => sum + op.totalCost, 0),
      totalRevenue: ops.reduce((sum, op) => sum + op.revenue, 0),
      totalMargin: ops.reduce((sum, op) => sum + op.margin, 0),
      avgMarginPercent: (ops.reduce((sum, op) => sum + op.marginPercent, 0) / ops.length).toFixed(1),
      avgEfficiency: Math.round(ops.reduce((sum, op) => sum + op.efficiencyIndex, 0) / ops.length),
      avgCostPerKwh: (ops.reduce((sum, op) => sum + op.costPerKwh, 0) / ops.length).toFixed(2),
      totalSites: ops.reduce((sum, op) => sum + op.sites, 0),
      avgBillingVariance: (ops.reduce((sum, op) => sum + op.billingVariance, 0) / ops.length).toFixed(2),
      totalProvisionGap: ops.reduce((sum, op) => sum + op.provisionGap, 0)
    };
  }, [operatorData]);

  const comparisonData = operators.map(op => ({
    operator: op,
    consumption: operatorData[op].totalConsumption,
    efficiency: operatorData[op].efficiencyIndex
  }));

  const energyMixData = operators.map(op => ({
    operator: op,
    EB: operatorData[op].ebConsumption,
    DG: operatorData[op].dgConsumption,
    Solar: operatorData[op].solarConsumption,
    BB: operatorData[op].bbConsumption
  }));

  const radarData = operators.map(op => ({
    operator: op,
    Efficiency: operatorData[op].efficiencyIndex,
    'EB Share': operatorData[op].ebShare,
    'Recovery Rate': operatorData[op].avgRecoveryRate
  }));

  const varianceData = operators.map(op => ({
    operator: op,
    variance: operatorData[op].billingVariance,
    provisionGap: operatorData[op].provisionGap
  }));

  const trendData = [
    { month: 'Apr', airtel: 11800000, vi: 9200000, jio: 10500000, bsnl: 7000000 },
    { month: 'May', airtel: 12000000, vi: 9400000, jio: 10700000, bsnl: 7100000 },
    { month: 'Jun', airtel: 12200000, vi: 9500000, jio: 10800000, bsnl: 7200000 },
    { month: 'Jul', airtel: 12100000, vi: 9600000, jio: 10900000, bsnl: 7250000 },
    { month: 'Aug', airtel: 12300000, vi: 9700000, jio: 11000000, bsnl: 7300000 },
    { month: 'Sep', airtel: 12400000, vi: 9750000, jio: 11100000, bsnl: 7350000 },
    { month: 'Oct', airtel: operatorData.Airtel.totalConsumption, vi: operatorData.VI.totalConsumption, jio: operatorData.Jio.totalConsumption, bsnl: operatorData.BSNL.totalConsumption }
  ];

  const revenueVsCostData = operators.map(op => ({
    operator: op,
    revenue: operatorData[op].revenue,
    cost: operatorData[op].totalCost,
    margin: operatorData[op].margin
  }));

  const modelData = [
    {
      model: 'PTM',
      operators: ['Airtel', 'VI'],
      totalRevenue: operatorData.Airtel.revenue + operatorData.VI.revenue,
      totalCost: operatorData.Airtel.totalCost + operatorData.VI.totalCost,
      avgMargin: ((operatorData.Airtel.marginPercent + operatorData.VI.marginPercent) / 2).toFixed(1),
      avgEfficiency: ((operatorData.Airtel.efficiencyIndex + operatorData.VI.efficiencyIndex) / 2).toFixed(1)
    },
    {
      model: 'FCM',
      operators: ['Jio', 'BSNL'],
      totalRevenue: operatorData.Jio.revenue + operatorData.BSNL.revenue,
      totalCost: operatorData.Jio.totalCost + operatorData.BSNL.totalCost,
      avgMargin: ((operatorData.Jio.marginPercent + operatorData.BSNL.marginPercent) / 2).toFixed(1),
      avgEfficiency: ((operatorData.Jio.efficiencyIndex + operatorData.BSNL.efficiencyIndex) / 2).toFixed(1)
    }
  ];

  const inefficientSitesByOperator = operators.flatMap(op => 
    Array.from({ length: 5 }, (_, i) => ({
      operator: op,
      site: `SITE-${op}-${100 + i}`,
      costPerKwh: Math.random() * 3 + 8,
      efficiency: Math.random() * 25 + 60,
      dgDependency: Math.random() * 50 + 30
    }))
  ).sort((a, b) => a.efficiency - b.efficiency).slice(0, 20);

  const operatorColors = {
    'Airtel': '#ef4444',
    'VI': '#f59e0b',
    'Jio': '#3b82f6',
    'BSNL': '#8b5cf6'
  };

  const formatNumber = (value) => {
    if (value >= 10000000) return `${(value / 10000000).toFixed(2)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(2)}L`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toFixed(0);
  };

  const formatCurrency = (value) => `₹${formatNumber(value)}`;

  const getMarginColor = (marginPercent) => {
    if (marginPercent >= 15) return 'text-green-600 bg-green-50';
    if (marginPercent >= 10) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 85) return 'text-green-600 bg-green-50';
    if (efficiency >= 75) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
      <div className="max-w-[1900px] mx-auto space-y-6">
        
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Operator-Level Energy Dashboard</h1>
              <p className="text-slate-600 mt-1">Comparative Analysis Across Operators, Circles & Energy Models</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-600">Reporting Period</div>
              <div className="text-lg font-semibold text-slate-800">{filters.month}</div>
              <div className="text-xs text-slate-500 mt-1">Multi-Operator Monitoring</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">Dashboard Filters</h3>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Month</label>
              <select value={filters.month} onChange={(e) => setFilters({...filters, month: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500">
                <option>October 2025</option>
                <option>September 2025</option>
                <option>August 2025</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Circle</label>
              <select value={filters.circle} onChange={(e) => setFilters({...filters, circle: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500">
                <option>All</option>
                {circles.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Energy Source</label>
              <select value={filters.energySource} onChange={(e) => setFilters({...filters, energySource: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500">
                <option>All</option>
                {energySources.map(src => <option key={src}>{src}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Site Type</label>
              <select value={filters.siteType} onChange={(e) => setFilters({...filters, siteType: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500">
                <option>All</option>
                <option>Ground</option>
                <option>Rooftop</option>
                <option>IBS</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total Consumption</span>
              <Zap className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatNumber(kpiData.totalConsumption)} kWh</div>
            <div className="text-xs opacity-75">All operators • {kpiData.totalSites} sites</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total Revenue</span>
              <DollarSign className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatCurrency(kpiData.totalRevenue)}</div>
            <div className="text-xs opacity-75">Energy recovery from operators</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total Cost</span>
              <Activity className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatCurrency(kpiData.totalCost)}</div>
            <div className="text-xs opacity-75">Avg: ₹{kpiData.avgCostPerKwh}/kWh</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total Margin</span>
              <Target className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatCurrency(kpiData.totalMargin)}</div>
            <div className="text-xs opacity-75">Avg: {kpiData.avgMarginPercent}%</div>
          </div>

          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Avg Efficiency</span>
              <TrendingUp className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{kpiData.avgEfficiency}</div>
            <div className="text-xs opacity-75">Efficiency index across operators</div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {operators.map(op => (
            <div key={op} className="bg-white rounded-xl p-5 shadow-sm border-l-4" style={{ borderColor: operatorColors[op] }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-bold text-lg text-slate-800">{op}</div>
                  <div className="text-xs text-slate-500">{operatorData[op].model} Model</div>
                </div>
                <Users className="w-6 h-6" style={{ color: operatorColors[op] }} />
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">Consumption:</span>
                  <span className="font-semibold text-slate-800">{formatNumber(operatorData[op].totalConsumption)} kWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Revenue:</span>
                  <span className="font-semibold text-slate-800">{formatCurrency(operatorData[op].revenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Margin:</span>
                  <span className={`px-2 py-0.5 rounded font-semibold ${getMarginColor(operatorData[op].marginPercent)}`}>
                    {operatorData[op].marginPercent}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Efficiency:</span>
                  <span className={`px-2 py-0.5 rounded font-semibold ${getEfficiencyColor(operatorData[op].efficiencyIndex)}`}>
                    {operatorData[op].efficiencyIndex}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Operator Consumption Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="operator" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatNumber} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip formatter={(val, name) => name === 'efficiency' ? val : formatNumber(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar yAxisId="left" dataKey="consumption" name="Consumption (kWh)" radius={[8, 8, 0, 0]}>
                  {comparisonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={operatorColors[entry.operator]} />
                  ))}
                </Bar>
                <Line yAxisId="right" type="monotone" dataKey="efficiency" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Efficiency Index" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Operator Performance Benchmarking</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="operator" tick={{ fill: '#64748b', fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
                <Radar name="Efficiency" dataKey="Efficiency" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                <Radar name="EB Share" dataKey="EB Share" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Radar name="Recovery Rate" dataKey="Recovery Rate" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Energy Mix by Operator (EB, DG, Solar, BB)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={energyMixData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="operator" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatNumber} />
                <Tooltip formatter={(val) => `${formatNumber(val)} kWh`} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="EB" stackId="a" fill="#3b82f6" />
                <Bar dataKey="DG" stackId="a" fill="#f59e0b" />
                <Bar dataKey="Solar" stackId="a" fill="#fbbf24" />
                <Bar dataKey="BB" stackId="a" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue vs Cost by Operator</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueVsCostData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="operator" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatCurrency} />
                <Tooltip formatter={formatCurrency} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="revenue" fill="#10b981" name="Revenue" radius={[8, 8, 0, 0]} />
                <Bar dataKey="cost" fill="#f59e0b" name="Cost" radius={[8, 8, 0, 0]} />
                <Bar dataKey="margin" fill="#3b82f6" name="Margin" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Consumption Trend by Operator</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatNumber} />
                <Tooltip formatter={(val) => `${formatNumber(val)} kWh`} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="airtel" stroke={operatorColors.Airtel} strokeWidth={2} dot={{ fill: operatorColors.Airtel, r: 4 }} name="Airtel" />
                <Line type="monotone" dataKey="vi" stroke={operatorColors.VI} strokeWidth={2} dot={{ fill: operatorColors.VI, r: 4 }} name="VI" />
                <Line type="monotone" dataKey="jio" stroke={operatorColors.Jio} strokeWidth={2} dot={{ fill: operatorColors.Jio, r: 4 }} name="Jio" />
                <Line type="monotone" dataKey="bsnl" stroke={operatorColors.BSNL} strokeWidth={2} dot={{ fill: operatorColors.BSNL, r: 4 }} name="BSNL" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">PTM vs FCM Model Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={modelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="model" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatCurrency} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip formatter={(val, name) => (name === 'avgMargin' || name === 'avgEfficiency') ? val : formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar yAxisId="left" dataKey="totalRevenue" fill="#10b981" name="Total Revenue" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="left" dataKey="totalCost" fill="#f59e0b" name="Total Cost" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="avgMargin" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 5 }} name="Avg Margin %" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {modelData.map(model => (
                <div key={model.model} className="p-3 bg-slate-50 rounded-lg">
                  <div className="font-bold text-sm text-slate-800 mb-2">{model.model} Model</div>
                  <div className="text-xs text-slate-600">Operators: {model.operators.join(', ')}</div>
                  <div className="text-xs text-slate-600 mt-1">Avg Efficiency: <span className="font-semibold">{model.avgEfficiency}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Billing Variance & Provision Gap Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={varianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="operator" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} domain={[0, 7]} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={formatCurrency} />
                <Tooltip formatter={(val, name) => name === 'variance' ? `${val}%` : formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar yAxisId="left" dataKey="variance" fill="#ef4444" name="Billing Variance %" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="provisionGap" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 5 }} name="Provision Gap (₹)" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 20 Inefficient Sites Across Operators</h3>
            <div className="overflow-y-auto max-h-80">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Site</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Operator</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Efficiency</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Cost/kWh</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">DG %</th>
                  </tr>
                </thead>
                <tbody>
                  {inefficientSitesByOperator.map((site, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-800">{site.site}</td>
                      <td className="px-3 py-2">
                        <span className="px-2 py-1 rounded text-xs font-semibold" style={{ backgroundColor: `${operatorColors[site.operator]}20`, color: operatorColors[site.operator] }}>
                          {site.operator}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getEfficiencyColor(site.efficiency)}`}>
                          {site.efficiency.toFixed(0)}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right text-orange-600 font-semibold">₹{site.costPerKwh.toFixed(2)}</td>
                      <td className="px-3 py-2 text-right text-red-600 font-semibold">{site.dgDependency.toFixed(0)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 shadow-sm border border-purple-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-purple-600" />
            Operator-Level Insights & Recommendations
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Key Findings by Operator:</p>
              <p>• <span className="font-semibold" style={{ color: operatorColors.Airtel }}>Airtel (PTM):</span> Best margin at {operatorData.Airtel.marginPercent}%, but {operatorData.Airtel.billingVariance}% billing variance needs attention</p>
              <p>• <span className="font-semibold" style={{ color: operatorColors.VI }}>VI (PTM):</span> Lowest efficiency at {operatorData.VI.efficiencyIndex}, high DG dependency ({operatorData.VI.dgRunHours} hrs), provision gap of {formatCurrency(operatorData.VI.provisionGap)}</p>
              <p>• <span className="font-semibold" style={{ color: operatorColors.Jio }}>Jio (FCM):</span> Highest margin at {operatorData.Jio.marginPercent}%, best efficiency ({operatorData.Jio.efficiencyIndex}), lowest variance ({operatorData.Jio.billingVariance}%)</p>
              <p>• <span className="font-semibold" style={{ color: operatorColors.BSNL }}>BSNL (FCM):</span> Lowest consumption but {operatorData.BSNL.billingVariance}% variance, provision gap {formatCurrency(operatorData.BSNL.provisionGap)}</p>
              <p>• <span className="font-semibold text-indigo-600">Model Comparison:</span> FCM model shows {modelData[1].avgMargin}% avg margin vs PTM's {modelData[0].avgMargin}%</p>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Recommended Actions:</p>
              <p>• <span className="font-semibold text-green-600">VI Optimization:</span> Focus on improving efficiency from 78 to 85+ through EB availability improvement</p>
              <p>• <span className="font-semibold text-blue-600">Billing Accuracy:</span> Implement automated variance detection for VI and BSNL to reduce to &lt;3%</p>
              <p>• <span className="font-semibold text-indigo-600">Provision Management:</span> Review provision logic for VI (₹{formatCurrency(operatorData.VI.provisionGap)} gap) - potential {formatCurrency(kpiData.totalProvisionGap * 0.3)} recovery</p>
              <p>• <span className="font-semibold text-teal-600">Best Practice Sharing:</span> Replicate Jio's efficiency model ({operatorData.Jio.efficiencyIndex}) across other operators</p>
              <p>• <span className="font-semibold text-purple-600">Recovery Improvement:</span> Target 98% recovery rate across all operators - potential {formatCurrency(kpiData.totalRevenue * 0.03)} additional revenue</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 text-center">
          <p className="text-xs text-slate-600">
            Operator-Level Energy Dashboard v1.0 | Prepared by: KiE Square Analytics | Client: Indus Towers Limited
          </p>
        </div>

      </div>
    </div>
  );
};

export default OperatorLevelDashboard;