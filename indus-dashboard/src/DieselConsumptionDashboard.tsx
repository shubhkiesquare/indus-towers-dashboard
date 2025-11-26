import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, ComposedChart, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Flame, TrendingUp, TrendingDown, AlertCircle, DollarSign, Fuel, Clock, Activity, AlertTriangle } from 'lucide-react';

interface Filters {
  month: string;
  circle: string;
  operator: string;
  siteCategory: string;
  dieselVendor: string;
}

const DieselConsumptionDashboard: React.FC = () => {
  const [filters, setFilters] = useState({
    month: 'October 2025',
    circle: 'All',
    operator: 'All',
    siteCategory: 'All',
    dieselVendor: 'All'
  });

  // Sample data generation
  const operators = ['Airtel', 'VI', 'Jio', 'BSNL'];
  const circles = ['North', 'South', 'East', 'West', 'Central'];
  const siteCategories = ['Ground', 'Rooftop', 'IBS'];
  const vendors = ['IOCL', 'BPCL', 'HPCL', 'Fuel Buddy'];

  // Generate diesel consumption data by circle
  const dieselDataByCircle = useMemo(() => {
    return {
      'North': {
        consumption: 850000,
        cost: 76500000,
        costPerLitre: 90,
        dgRunHours: 1250,
        efficiency: 3.2,
        swipeQuantity: 870000,
        variance: 2.3,
        sites: 1250,
        fuelTheft: 1.8
      },
      'South': {
        consumption: 1223000,
        cost: 110070000,
        costPerLitre: 90,
        dgRunHours: 1850,
        efficiency: 3.0,
        swipeQuantity: 1280000,
        variance: 4.7,
        sites: 1180,
        fuelTheft: 3.2
      },
      'East': {
        consumption: 1040000,
        cost: 93600000,
        costPerLitre: 90,
        dgRunHours: 1560,
        efficiency: 3.1,
        swipeQuantity: 1085000,
        variance: 4.3,
        sites: 980,
        fuelTheft: 2.8
      },
      'West': {
        consumption: 742000,
        cost: 66780000,
        costPerLitre: 90,
        dgRunHours: 1115,
        efficiency: 3.3,
        swipeQuantity: 758000,
        variance: 2.2,
        sites: 1450,
        fuelTheft: 1.5
      },
      'Central': {
        consumption: 758000,
        cost: 68220000,
        costPerLitre: 90,
        dgRunHours: 1138,
        efficiency: 3.0,
        swipeQuantity: 785000,
        variance: 3.6,
        sites: 890,
        fuelTheft: 2.4
      }
    };
  }, []);

  // Aggregate KPIs
  const kpiData = useMemo(() => {
    const circleValues = Object.values(dieselDataByCircle);
    return {
      totalConsumption: circleValues.reduce((sum, c) => sum + c.consumption, 0),
      totalCost: circleValues.reduce((sum, c) => sum + c.cost, 0),
      avgCostPerLitre: (circleValues.reduce((sum, c) => sum + c.costPerLitre, 0) / circleValues.length).toFixed(2),
      totalDgRunHours: circleValues.reduce((sum, c) => sum + c.dgRunHours, 0),
      avgDgRunHours: Math.round(circleValues.reduce((sum, c) => sum + c.dgRunHours, 0) / circleValues.length),
      avgEfficiency: (circleValues.reduce((sum, c) => sum + c.efficiency, 0) / circleValues.length).toFixed(2),
      totalSwipeQuantity: circleValues.reduce((sum, c) => sum + c.swipeQuantity, 0),
      avgVariance: (circleValues.reduce((sum, c) => sum + c.variance, 0) / circleValues.length).toFixed(2),
      totalSites: circleValues.reduce((sum, c) => sum + c.sites, 0),
      avgFuelTheft: (circleValues.reduce((sum, c) => sum + c.fuelTheft, 0) / circleValues.length).toFixed(2),
      totalVariance: circleValues.reduce((sum, c) => sum + c.swipeQuantity, 0) - circleValues.reduce((sum, c) => sum + c.consumption, 0)
    };
  }, [dieselDataByCircle]);

  // Circle comparison data
  const circleData = circles.map(circle => ({
    circle,
    consumption: dieselDataByCircle[circle].consumption,
    cost: dieselDataByCircle[circle].cost,
    dgRunHours: dieselDataByCircle[circle].dgRunHours,
    efficiency: dieselDataByCircle[circle].efficiency,
    variance: dieselDataByCircle[circle].variance
  }));

  // Monthly trend data
  const trendData = [
    { month: 'Apr', consumption: 4350000, cost: 391500000, dgHours: 6520, efficiency: 3.15 },
    { month: 'May', consumption: 4480000, cost: 403200000, dgHours: 6680, efficiency: 3.12 },
    { month: 'Jun', consumption: 4520000, cost: 406800000, dgHours: 6750, efficiency: 3.10 },
    { month: 'Jul', consumption: 4380000, cost: 394200000, dgHours: 6580, efficiency: 3.18 },
    { month: 'Aug', consumption: 4550000, cost: 409500000, dgHours: 6820, efficiency: 3.11 },
    { month: 'Sep', consumption: 4420000, cost: 397800000, dgHours: 6620, efficiency: 3.14 },
    { month: 'Oct', consumption: kpiData.totalConsumption, cost: kpiData.totalCost, dgHours: kpiData.totalDgRunHours, efficiency: parseFloat(kpiData.avgEfficiency) }
  ];

  // Swipe vs Consumption Reconciliation
  const reconciliationData = circles.map(circle => ({
    circle,
    swipe: dieselDataByCircle[circle].swipeQuantity,
    actual: dieselDataByCircle[circle].consumption,
    difference: dieselDataByCircle[circle].swipeQuantity - dieselDataByCircle[circle].consumption,
    variancePercent: dieselDataByCircle[circle].variance
  }));

  // Diesel cost breakdown
  const costBreakdown = [
    { component: 'Diesel Purchase', amount: kpiData.totalCost * 0.85, percentage: 85 },
    { component: 'Transportation', amount: kpiData.totalCost * 0.08, percentage: 8 },
    { component: 'Storage & Handling', amount: kpiData.totalCost * 0.04, percentage: 4 },
    { component: 'Losses/Theft', amount: kpiData.totalCost * parseFloat(kpiData.avgFuelTheft) / 100, percentage: parseFloat(kpiData.avgFuelTheft) },
    { component: 'Others', amount: kpiData.totalCost * (0.03 - parseFloat(kpiData.avgFuelTheft) / 100), percentage: (3 - parseFloat(kpiData.avgFuelTheft)).toFixed(1) }
  ];

  // Vendor-wise distribution
  const vendorData = vendors.map(vendor => ({
    vendor,
    volume: kpiData.totalConsumption / vendors.length * (0.8 + Math.random() * 0.4),
    avgRate: 88 + Math.random() * 4,
    quality: 95 + Math.random() * 5,
    deliveryTime: 24 + Math.random() * 12
  }));

  // Inefficient sites
  const inefficientSites = Array.from({ length: 30 }, (_, i) => ({
    site: `SITE-DG-${4000 + i}`,
    circle: circles[Math.floor(Math.random() * circles.length)],
    operator: operators[Math.floor(Math.random() * operators.length)],
    consumption: Math.random() * 5000 + 2000,
    dgRunHours: Math.random() * 200 + 150,
    efficiency: Math.random() * 1 + 2.5,
    costPerLitre: Math.random() * 10 + 85,
    variance: Math.random() * 15 + 2,
    anomalyFlag: Math.random() > 0.7 ? 'Yes' : 'No'
  })).sort((a, b) => a.efficiency - b.efficiency);

  // Efficiency scenario data
  const scenarioData = [
    { 
      scenario: 'Current', 
      cost: kpiData.totalCost, 
      efficiency: parseFloat(kpiData.avgEfficiency),
      savings: 0,
      dgReduction: 0
    },
    { 
      scenario: 'Efficiency +10%', 
      cost: kpiData.totalCost * 0.91, 
      efficiency: parseFloat(kpiData.avgEfficiency) * 1.1,
      savings: kpiData.totalCost * 0.09,
      dgReduction: 10
    },
    { 
      scenario: 'DG Hours -15%', 
      cost: kpiData.totalCost * 0.85, 
      efficiency: parseFloat(kpiData.avgEfficiency),
      savings: kpiData.totalCost * 0.15,
      dgReduction: 15
    },
    { 
      scenario: 'Theft Control', 
      cost: kpiData.totalCost * 0.97, 
      efficiency: parseFloat(kpiData.avgEfficiency),
      savings: kpiData.totalCost * 0.03,
      dgReduction: 0
    },
    { 
      scenario: 'Combined', 
      cost: kpiData.totalCost * 0.75, 
      efficiency: parseFloat(kpiData.avgEfficiency) * 1.15,
      savings: kpiData.totalCost * 0.25,
      dgReduction: 25
    }
  ];

  // Hourly DG usage pattern
  const hourlyPattern = Array.from({ length: 24 }, (_, hour) => ({
    hour: `${hour}:00`,
    usage: hour < 6 || hour > 22 
      ? Math.random() * 3000 + 5000
      : Math.random() * 2000 + 2000,
    anomaly: (hour >= 0 && hour <= 5) ? Math.random() * 500 : 0
  }));

  const formatNumber = (value) => {
    if (value >= 10000000) return `${(value / 10000000).toFixed(2)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(2)}L`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toFixed(0);
  };

  const formatCurrency = (value) => {
    return `₹${formatNumber(value)}`;
  };

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 3.3) return 'text-green-600 bg-green-50';
    if (efficiency >= 3.0) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getVarianceColor = (variance) => {
    if (variance < 3) return 'text-green-600 bg-green-50';
    if (variance < 5) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50 p-6">
      <div className="max-w-[1900px] mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Diesel Consumption Dashboard</h1>
              <p className="text-slate-600 mt-1">DG Operations, Fuel Efficiency & Swipe Reconciliation</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-600">Reporting Period</div>
              <div className="text-lg font-semibold text-slate-800">{filters.month}</div>
              <div className="text-xs text-slate-500 mt-1">Diesel Tracking System</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 uppercase tracking-wide">Dashboard Filters</h3>
          <div className="grid grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Month</label>
              <select 
                value={filters.month}
                onChange={(e) => setFilters({...filters, month: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option>October 2025</option>
                <option>September 2025</option>
                <option>August 2025</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Circle</label>
              <select 
                value={filters.circle}
                onChange={(e) => setFilters({...filters, circle: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option>All</option>
                {circles.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Operator</label>
              <select 
                value={filters.operator}
                onChange={(e) => setFilters({...filters, operator: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option>All</option>
                {operators.map(op => <option key={op}>{op}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Diesel Vendor</label>
              <select 
                value={filters.dieselVendor}
                onChange={(e) => setFilters({...filters, dieselVendor: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option>All</option>
                {vendors.map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">Site Category</label>
              <select 
                value={filters.siteCategory}
                onChange={(e) => setFilters({...filters, siteCategory: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option>All</option>
                {siteCategories.map(cat => <option key={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Primary KPI Cards */}
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total Diesel Consumption</span>
              <Fuel className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatNumber(kpiData.totalConsumption)} L</div>
            <div className="text-xs opacity-75">Across {kpiData.totalSites} sites</div>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Total Diesel Cost</span>
              <DollarSign className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatCurrency(kpiData.totalCost)}</div>
            <div className="text-xs opacity-75">Avg: ₹{kpiData.avgCostPerLitre}/L</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">DG Run Hours</span>
              <Clock className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{formatNumber(kpiData.totalDgRunHours)} Hrs</div>
            <div className="text-xs opacity-75">Avg: {kpiData.avgDgRunHours} hrs/circle</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Fuel Efficiency</span>
              <Activity className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{kpiData.avgEfficiency} kWh/L</div>
            <div className="text-xs opacity-75">Target: 3.5 kWh/L</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">Swipe Variance</span>
              <AlertTriangle className="w-6 h-6 opacity-75" />
            </div>
            <div className="text-3xl font-bold mb-2">{kpiData.avgVariance}%</div>
            <div className="text-xs opacity-75">Diff: {formatNumber(kpiData.totalVariance)} L</div>
          </div>
        </div>

        {/* Secondary KPIs */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Swipe Quantity</div>
                <div className="text-2xl font-bold text-slate-800">{formatNumber(kpiData.totalSwipeQuantity)} L</div>
              </div>
              <div className="text-orange-600">
                <Fuel className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Actual Consumption</div>
                <div className="text-2xl font-bold text-slate-800">{formatNumber(kpiData.totalConsumption)} L</div>
              </div>
              <div className="text-blue-600">
                <Activity className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Estimated Theft/Loss</div>
                <div className="text-2xl font-bold text-red-600">{kpiData.avgFuelTheft}%</div>
              </div>
              <div className="text-red-600">
                <AlertCircle className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-600 mb-1">Cost per DG Hour</div>
                <div className="text-2xl font-bold text-slate-800">₹{(kpiData.totalCost / kpiData.totalDgRunHours).toFixed(0)}</div>
              </div>
              <div className="text-green-600">
                <DollarSign className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>

        {/* Diesel Consumption Trends & Circle Comparison */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Diesel Consumption & Cost Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={trendData}>
                <defs>
                  <linearGradient id="dieselGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatNumber(val)} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} domain={[2.8, 3.4]} />
                <Tooltip 
                  formatter={(val, name) => {
                    if (name === 'efficiency') return `${val} kWh/L`;
                    if (name === 'dgHours') return `${formatNumber(val)} hrs`;
                    return name === 'consumption' ? `${formatNumber(val)} L` : formatCurrency(val);
                  }}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Area yAxisId="left" type="monotone" dataKey="consumption" fill="url(#dieselGradient)" stroke="#f59e0b" strokeWidth={2} name="Consumption (L)" />
                <Bar yAxisId="left" dataKey="cost" fill="#ef4444" name="Cost (₹)" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="efficiency" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Efficiency (kWh/L)" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Circle-wise Diesel Consumption & DG Hours</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={circleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="circle" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatNumber(val)} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  formatter={(val, name) => {
                    if (name === 'dgRunHours') return `${val} hrs`;
                    return name === 'consumption' ? `${formatNumber(val)} L` : formatCurrency(val);
                  }}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="consumption" fill="#f59e0b" name="Consumption (L)" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="right" dataKey="dgRunHours" fill="#3b82f6" name="DG Run Hours" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Swipe vs Consumption Reconciliation & Hourly Pattern */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Swipe vs Consumption Reconciliation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={reconciliationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="circle" tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatNumber(val)} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} domain={[0, 6]} />
                <Tooltip 
                  formatter={(val, name) => {
                    if (name === 'variancePercent') return `${val}%`;
                    return `${formatNumber(val)} L`;
                  }}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="swipe" fill="#10b981" name="Swipe Quantity" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="left" dataKey="actual" fill="#3b82f6" name="Actual Consumption" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="variancePercent" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 5 }} name="Variance %" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">24-Hour DG Usage Pattern (Anomaly Detection)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={hourlyPattern}>
                <defs>
                  <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 10 }} angle={-45} textAnchor="end" height={70} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  formatter={(val) => `${formatNumber(val)} L`}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Area type="monotone" dataKey="usage" fill="url(#usageGradient)" stroke="#3b82f6" strokeWidth={2} name="Normal Usage" />
                <Bar dataKey="anomaly" fill="#ef4444" name="Anomaly" radius={[8, 8, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
            <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
              <p className="text-xs text-red-800">
                <span className="font-bold">Alert:</span> Suspicious swipe activity detected between 12 AM - 5 AM. Investigate {formatNumber(hourlyPattern.reduce((sum, h) => sum + h.anomaly, 0))} L anomaly.
              </p>
            </div>
          </div>
        </div>

        {/* Cost Breakdown & Vendor Performance */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Diesel Cost Component Breakdown</h3>
            <div className="space-y-4">
              {costBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-700">{item.component}</span>
                    <span className="text-sm font-bold text-slate-800">{formatCurrency(item.amount)} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        item.component === 'Losses/Theft' 
                          ? 'bg-gradient-to-r from-red-500 to-red-600'
                          : 'bg-gradient-to-r from-orange-500 to-red-500'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-slate-800">Total Diesel Cost</span>
                <span className="text-base font-bold text-orange-600">{formatCurrency(kpiData.totalCost)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Diesel Vendor Performance</h3>
            <div className="overflow-y-auto max-h-80">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Vendor</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Volume (L)</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Avg Rate</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Quality %</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Delivery (Hrs)</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorData.map((vendor, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-800">{vendor.vendor}</td>
                      <td className="px-3 py-2 text-right text-slate-600">{formatNumber(vendor.volume)}</td>
                      <td className="px-3 py-2 text-right text-orange-600 font-semibold">₹{vendor.avgRate.toFixed(2)}</td>
                      <td className="px-3 py-2 text-right text-green-600">{vendor.quality.toFixed(1)}%</td>
                      <td className="px-3 py-2 text-right text-blue-600">{vendor.deliveryTime.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-blue-800">
                <span className="font-bold">Recommendation:</span> HPCL shows best quality-price balance. Consider increasing allocation by 15%.
              </p>
            </div>
          </div>
        </div>

        {/* Inefficient Sites & Efficiency Scenarios */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 30 Fuel Inefficient Sites</h3>
            <div className="overflow-y-auto max-h-96">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Site</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-700">Circle</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Efficiency</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">DG Hours</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-700">Variance</th>
                  </tr>
                </thead>
                <tbody>
                  {inefficientSites.map((site, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-3 py-2 font-medium text-slate-800">{site.site}</td>
                      <td className="px-3 py-2 text-slate-600">{site.circle}</td>
                      <td className="px-3 py-2 text-right">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getEfficiencyColor(site.efficiency)}`}>
                          {site.efficiency.toFixed(2)} kWh/L
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right text-slate-600">{site.dgRunHours.toFixed(0)}</td>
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
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Diesel Efficiency Gain Scenarios</h3>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={scenarioData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="scenario" tick={{ fill: '#64748b', fontSize: 11 }} angle={-15} textAnchor="end" height={80} />
                <YAxis yAxisId="left" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => formatCurrency(val)} />
                <YAxis yAxisId="right" orientation="right" tick={{ fill: '#64748b', fontSize: 12 }} domain={[0, 30]} />
                <Tooltip 
                  formatter={(val, name) => {
                    if (name === 'efficiency') return `${val} kWh/L`;
                    if (name === 'dgReduction') return `${val}%`;
                    return formatCurrency(val);
                  }}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="cost" fill="#f59e0b" name="Total Cost" radius={[8, 8, 0, 0]} />
                <Bar yAxisId="left" dataKey="savings" fill="#10b981" name="Potential Savings" radius={[8, 8, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="dgReduction" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 4 }} name="DG Reduction %" />
              </ComposedChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                <span className="font-bold">Maximum Potential:</span> Combined optimization shows 
                <span className="font-bold text-green-600"> {formatCurrency(scenarioData[4].savings)} (25%)</span> savings with 25% DG reduction and improved efficiency
              </p>
            </div>
          </div>
        </div>

        {/* Root Cause Analysis */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 shadow-sm border border-orange-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            Root Cause Analysis & Corrective Actions
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Key Issues Identified:</p>
              <p>• <span className="font-semibold text-red-600">High DG Dependency:</span> South circle at {dieselDataByCircle.South.dgRunHours} hrs/month - 48% above target</p>
              <p>• <span className="font-semibold text-orange-600">Fuel Theft/Pilferage:</span> Average {kpiData.avgFuelTheft}% loss detected - approx {formatCurrency(kpiData.totalCost * parseFloat(kpiData.avgFuelTheft) / 100)}/month</p>
              <p>• <span className="font-semibold text-yellow-600">Low Efficiency:</span> Current {kpiData.avgEfficiency} kWh/L vs target 3.5 kWh/L - 14% below target</p>
              <p>• <span className="font-semibold text-purple-600">Swipe Variance:</span> {kpiData.avgVariance}% variance indicates reconciliation issues and possible theft</p>
              <p>• <span className="font-semibold text-blue-600">Anomalous Swipes:</span> Night-time (12 AM-5 AM) swipes need investigation</p>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-800">Recommended Actions:</p>
              <p>• <span className="font-semibold text-green-600">DG Optimization:</span> Reduce DG hours by 20% through improved EB scheduling - savings {formatCurrency(scenarioData[2].savings)}</p>
              <p>• <span className="font-semibold text-blue-600">Theft Prevention:</span> Install fuel level sensors and GPS tracking on all tankers - potential recovery {formatCurrency(scenarioData[3].savings)}</p>
              <p>• <span className="font-semibold text-indigo-600">Efficiency Improvement:</span> Conduct DG maintenance and calibration - target 3.5 kWh/L efficiency</p>
              <p>• <span className="font-semibold text-teal-600">Swipe Reconciliation:</span> Implement automated swipe-to-consumption matching with &lt;5% variance threshold</p>
              <p>• <span className="font-semibold text-purple-600">Vendor Optimization:</span> Consolidate with top 2 vendors for better rates and quality</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 text-center">
          <p className="text-xs text-slate-600">
            Diesel Consumption Dashboard v1.0 | Prepared by: KiE Square Analytics | Client: Indus Towers Limited
          </p>
        </div>

      </div>
    </div>
  );
};

export default DieselConsumptionDashboard;