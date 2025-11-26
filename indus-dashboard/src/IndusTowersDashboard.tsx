import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, AlertCircle, DollarSign } from 'lucide-react';

const IndusTowersDashboard = () => {
  const [filters, setFilters] = useState({
    month: 'July 2025',
    model: 'Both',
    operator: 'All',
    circle: 'All',
    siteType: 'All',
    topN: 100
  });

  // Sample data generation
  const operators = ['Airtel', 'VI', 'Jio', 'BSNL'];
  const circles = ['North', 'South', 'East', 'West', 'Central'];
  const models = { 'Airtel': 'PTM', 'VI': 'PTM', 'Jio': 'FCM', 'BSNL': 'FCM' };

  // Generate KPI data - Operator-wise
  const operatorKPIData = useMemo(() => {
    return {
      'Airtel': {
        revenue: 15000000,
        cost: 12000000,
        netMargin: 3000000,
        marginPercent: 20.0,
        reimbursedGap: 1200000,
        lossSites: 15
      },
      'Jio': {
        revenue: 18000000,
        cost: 14500000,
        netMargin: 3500000,
        marginPercent: 19.4,
        reimbursedGap: 800000,
        lossSites: 12
      },
      'VI': {
        revenue: 10000000,
        cost: 8500000,
        netMargin: 1500000,
        marginPercent: 15.0,
        reimbursedGap: 900000,
        lossSites: 22
      },
      'BSNL': {
        revenue: 7000000,
        cost: 6000000,
        netMargin: 1000000,
        marginPercent: 14.3,
        reimbursedGap: 300000,
        lossSites: 25
      }
    };
  }, [filters]);

  // Aggregate KPI data for overall metrics
  const kpiData = useMemo(() => {
    const totalRevenue = Object.values(operatorKPIData).reduce((sum, op) => sum + op.revenue, 0);
    const totalCost = Object.values(operatorKPIData).reduce((sum, op) => sum + op.cost, 0);
    const totalGap = Object.values(operatorKPIData).reduce((sum, op) => sum + op.reimbursedGap, 0);
    
    return {
      revenue: totalRevenue,
      cost: totalCost,
      netMargin: totalRevenue - totalCost,
      marginPercent: ((totalRevenue - totalCost) / totalRevenue * 100).toFixed(2),
      provisionGap: 2400000,
      reimbursedGap: totalGap,
      lossSites: 18,
      ebRate: 8.5,
      dgRate: 245
    };
  }, [operatorKPIData]);

  // Revenue vs Cost by Operator
  const revenueVsCostData = operators.map(op => ({
    operator: op,
    revenue: operatorKPIData[op].revenue,
    cost: operatorKPIData[op].cost
  }));

  // Waterfall data
  const waterfallData = [
    { name: 'Opening Unbilled', value: 5200000, fill: '#3b82f6' },
    { name: 'Input Billing', value: 42000000, fill: '#10b981' },
    { name: 'Provision Reversal', value: 1800000, fill: '#10b981' },
    { name: 'Closing Unbilled', value: -4000000, fill: '#ef4444' },
    { name: 'Total Revenue', value: 45000000, fill: '#8b5cf6' },
    { name: 'EB Cost', value: -15000000, fill: '#ef4444' },
    { name: 'Diesel Cost', value: -12000000, fill: '#ef4444' },
    { name: 'DG Run', value: -6000000, fill: '#ef4444' },
    { name: 'Other Costs', value: -5000000, fill: '#ef4444' },
    { name: 'Net Margin', value: 7000000, fill: '#10b981' }
  ];

  // Top/Bottom sites data
  const topSitesData = Array.from({ length: filters.topN }, (_, i) => ({
    site: `SITE-${1000 + i}`,
    gap: Math.random() * 50000 + 10000
  })).sort((a, b) => b.gap - a.gap).slice(0, 20);

  const bottomSitesData = Array.from({ length: 20 }, (_, i) => ({
    site: `SITE-${5000 + i}`,
    gap: Math.random() * -30000 - 5000
  })).sort((a, b) => a.gap - b.gap);

  // Cost composition
  const costCompositionData = [
    { name: 'EB', value: 15000000, color: '#3b82f6' },
    { name: 'Diesel', value: 12000000, color: '#f59e0b' },
    { name: 'DG Run', value: 6000000, color: '#10b981' },
    { name: 'Solar', value: 3000000, color: '#fbbf24' },
    { name: 'Others', value: 2000000, color: '#8b5cf6' }
  ];

  // Scatter data
  const scatterData = Array.from({ length: 50 }, () => ({
    revenue: Math.random() * 1000000 + 200000,
    cost: Math.random() * 800000 + 150000,
    dgHours: Math.random() * 500 + 100,
    operator: operators[Math.floor(Math.random() * operators.length)]
  }));

  // Matrix data
  const matrixData = operators.flatMap(op => 
    circles.slice(0, 3).map(circle => ({
      operator: op,
      circle: circle,
      sites: Math.floor(Math.random() * 200 + 50),
      revenue: Math.random() * 5000000 + 2000000,
      cost: Math.random() * 4000000 + 1500000,
      margin: 0,
      marginPercent: 0,
      gap: Math.random() * 500000 + 100000
    }))
  ).map(row => {
    row.margin = row.revenue - row.cost;
    row.marginPercent = (row.margin / row.revenue * 100).toFixed(1);
    return row;
  });

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    return `₹${(value / 1000).toFixed(0)} K`;
  };

  const getMarginColor = (marginPercent) => {
    if (marginPercent < 0) return 'text-red-600 bg-red-50';
    if (marginPercent < 5) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  // Component for operator-wise KPI card
  const OperatorKPICard = ({ title, dataKey, icon: Icon, gradient, showPercent = false }) => {
    return (
      <div className={`bg-gradient-to-br ${gradient} rounded-xl p-5 text-white shadow-lg`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium opacity-90">{title}</span>
          <Icon className="w-5 h-5 opacity-75" />
        </div>
        <div className="space-y-2">
          {operators.map(op => (
            <div key={op} className="flex justify-between items-center bg-white bg-opacity-10 rounded px-2 py-1.5">
              <span className="text-xs font-medium">{op}</span>
              <span className="text-sm font-bold">
                {showPercent 
                  ? `${operatorKPIData[op][dataKey]}%`
                  : formatCurrency(operatorKPIData[op][dataKey])
                }
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-2 border-t border-white border-opacity-20">
          <div className="flex justify-between items-center">
            <span className="text-xs opacity-75">Total</span>
            <span className="text-base font-bold">
              {showPercent 
                ? `${kpiData[dataKey === 'lossSites' ? 'lossSites' : 'marginPercent']}%`
                : formatCurrency(kpiData[dataKey])
              }
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-[1800px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Indus Towers P&L Dashboard</h1>
              <p className="text-slate-600 mt-1">Unified PTM & FCM Financial Tracking</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-600">Last Updated</div>
              <div className="text-lg font-semibold text-slate-800">{filters.month}</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">Global Filters</h3>
          <div className="grid grid-cols-6 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Month</label>
              <select 
                value={filters.month}
                onChange={(e) => setFilters({...filters, month: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option>July 2025</option>
                <option>June 2025</option>
                <option>May 2025</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Model Type</label>
              <select 
                value={filters.model}
                onChange={(e) => setFilters({...filters, model: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option>Both</option>
                <option>PTM</option>
                <option>FCM</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Operator</label>
              <select 
                value={filters.operator}
                onChange={(e) => setFilters({...filters, operator: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option>All</option>
                {operators.map(op => <option key={op}>{op}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Circle</label>
              <select 
                value={filters.circle}
                onChange={(e) => setFilters({...filters, circle: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option>All</option>
                {circles.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Site Type</label>
              <select 
                value={filters.siteType}
                onChange={(e) => setFilters({...filters, siteType: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option>All</option>
                <option>Rooftop</option>
                <option>Ground</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Top N Sites</label>
              <select 
                value={filters.topN}
                onChange={(e) => setFilters({...filters, topN: Number(e.target.value)})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={500}>500</option>
                <option value={1000}>1000</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPI Cards - Operator-wise */}
        <div className="grid grid-cols-5 gap-4">
          <OperatorKPICard 
            title="Total Revenue"
            dataKey="revenue"
            icon={DollarSign}
            gradient="from-blue-500 to-blue-600"
          />
          
          <OperatorKPICard 
            title="Total Cost"
            dataKey="cost"
            icon={TrendingUp}
            gradient="from-orange-500 to-orange-600"
          />
          
          <OperatorKPICard 
            title="Net Margin"
            dataKey="netMargin"
            icon={TrendingUp}
            gradient="from-green-500 to-green-600"
          />
          
          <OperatorKPICard 
            title="Reimbursed Gap"
            dataKey="reimbursedGap"
            icon={AlertCircle}
            gradient="from-purple-500 to-purple-600"
          />
          
          <OperatorKPICard 
            title="Loss Sites"
            dataKey="lossSites"
            icon={TrendingDown}
            gradient="from-red-500 to-red-600"
            showPercent={true}
          />
        </div>

        {/* Additional KPIs */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">EB Rate</div>
            <div className="text-xl font-bold text-slate-800">₹{kpiData.ebRate}/kWh</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">DG Rate</div>
            <div className="text-xl font-bold text-slate-800">₹{kpiData.dgRate}/Hr</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">Provision Gap</div>
            <div className="text-xl font-bold text-slate-800">{formatCurrency(kpiData.provisionGap)}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">Margin %</div>
            <div className="text-xl font-bold text-green-600">{kpiData.marginPercent}%</div>
          </div>
        </div>

        {/* Revenue vs Cost & Waterfall */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue vs Cost by Operator</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueVsCostData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="operator" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <Tooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[8, 8, 0, 0]} />
                <Bar dataKey="cost" fill="#f59e0b" name="Cost" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">P&L Waterfall</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={waterfallData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} angle={-15} textAnchor="end" height={80} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <Tooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {waterfallData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top & Bottom Sites */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Top {filters.topN} Sites by Reimbursement Gap</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topSitesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <YAxis dataKey="site" type="category" tick={{ fill: '#64748b', fontSize: 10 }} width={80} />
                <Tooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Bar dataKey="gap" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Bottom 20 Sites (Negative Gaps)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bottomSitesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <YAxis dataKey="site" type="category" tick={{ fill: '#64748b', fontSize: 10 }} width={80} />
                <Tooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Bar dataKey="gap" fill="#ef4444" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profitability Matrix */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Site & Circle Profitability Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Operator</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Circle</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Sites</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Revenue</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Cost</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Margin</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Margin %</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-700">Gap</th>
                </tr>
              </thead>
              <tbody>
                {matrixData.map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-800">{row.operator}</td>
                    <td className="px-4 py-3 text-slate-600">{row.circle}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{row.sites}</td>
                    <td className="px-4 py-3 text-right text-slate-800">{formatCurrency(row.revenue)}</td>
                    <td className="px-4 py-3 text-right text-slate-800">{formatCurrency(row.cost)}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-800">{formatCurrency(row.margin)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getMarginColor(row.marginPercent)}`}>
                        {row.marginPercent}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-slate-800">{formatCurrency(row.gap)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cost Composition & Scatter */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Cost Composition</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={costCompositionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={(entry) => `${entry.name}: ${((entry.value / 38000000) * 100).toFixed(1)}%`}
                  labelLine={{ stroke: '#94a3b8', strokeWidth: 1 }}
                >
                  {costCompositionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Revenue vs Cost Efficiency</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="revenue" name="Revenue" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <YAxis dataKey="cost" name="Cost" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <Tooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
                <Legend />
                <Scatter name="Airtel" data={scatterData.filter(d => d.operator === 'Airtel')} fill="#3b82f6" />
                <Scatter name="VI" data={scatterData.filter(d => d.operator === 'VI')} fill="#f59e0b" />
                <Scatter name="Jio" data={scatterData.filter(d => d.operator === 'Jio')} fill="#10b981" />
                <Scatter name="BSNL" data={scatterData.filter(d => d.operator === 'BSNL')} fill="#8b5cf6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dynamic Insights */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-sm border border-blue-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            Key Insights & Recommendations
          </h3>
          <div className="space-y-2 text-sm text-slate-700">
            <p>• <span className="font-semibold">PTM sites under Airtel</span> show ₹2.4 Cr unreimbursed gap, primarily driven by DG run hour inefficiencies in South Circle.</p>
            <p>• Top {filters.topN} sites contribute to <span className="font-semibold text-red-600">68% of total margin loss</span> - immediate attention required.</p>
            <p>• EB cost efficiency at ₹{kpiData.ebRate}/kWh shows <span className="font-semibold text-green-600">8% improvement</span> compared to last quarter.</p>
            <p>• <span className="font-semibold">{kpiData.lossSites}% loss-making sites</span> concentrated in Central and East circles - recommend operational audit.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default IndusTowersDashboard;
