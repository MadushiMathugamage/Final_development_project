import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Users, Clock, ShoppingBag, TrendingUp, Target, Eye } from 'lucide-react';
import { useState } from 'react';

const weeklyActivity = [
  { day: 'Mon', visits: 420, purchases: 145, avgTime: 8.5 },
  { day: 'Tue', visits: 380, purchases: 132, avgTime: 7.8 },
  { day: 'Wed', visits: 450, purchases: 165, avgTime: 9.2 },
  { day: 'Thu', visits: 490, purchases: 178, avgTime: 9.8 },
  { day: 'Fri', visits: 520, purchases: 195, avgTime: 10.5 },
  { day: 'Sat', visits: 680, purchases: 280, avgTime: 12.3 },
  { day: 'Sun', visits: 590, purchases: 235, avgTime: 11.1 },
];

const categoryPreferences = [
  { category: 'Fresh Produce', value: 85 },
  { category: 'Dairy', value: 72 },
  { category: 'Bakery', value: 68 },
  { category: 'Meat & Seafood', value: 78 },
  { category: 'Beverages', value: 65 },
  { category: 'Snacks', value: 60 },
];

const buyingPatterns = [
  { time: '6 AM', orders: 12 },
  { time: '9 AM', orders: 45 },
  { time: '12 PM', orders: 78 },
  { time: '3 PM', orders: 62 },
  { time: '6 PM', orders: 125 },
  { time: '9 PM', orders: 85 },
  { time: '12 AM', orders: 15 },
];

const topCustomers = [
  { name: 'Sarah Johnson', orders: 47, spent: 2340, avgOrder: 49.79, segment: 'High Value' },
  { name: 'Michael Chen', orders: 42, spent: 2180, avgOrder: 51.90, segment: 'High Value' },
  { name: 'Emily Davis', orders: 38, spent: 1850, avgOrder: 48.68, segment: 'High Value' },
  { name: 'James Wilson', orders: 35, spent: 1620, avgOrder: 46.29, segment: 'Regular' },
  { name: 'Lisa Anderson', orders: 33, spent: 1540, avgOrder: 46.67, segment: 'Regular' },
];

export function CustomerBehavior() {
  const [selectedMetric, setSelectedMetric] = useState<'visits' | 'purchases'>('purchases');

  const behaviorMetrics = [
    { label: 'Avg Session Time', value: '9.5 min', change: '+12%', icon: Clock, color: 'bg-blue-500' },
    { label: 'Conversion Rate', value: '38.5%', change: '+5.2%', icon: Target, color: 'bg-green-500' },
    { label: 'Repeat Purchase Rate', value: '64%', change: '+8.1%', icon: ShoppingBag, color: 'bg-purple-500' },
    { label: 'Cart Abandonment', value: '22%', change: '-3.4%', icon: Eye, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {behaviorMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${metric.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-green-600">{metric.change}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
            </div>
          );
        })}
      </div>

      {/* Weekly Activity & Buying Patterns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Weekly Activity</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedMetric('visits')}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  selectedMetric === 'visits'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Visits
              </button>
              <button
                onClick={() => setSelectedMetric('purchases')}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  selectedMetric === 'purchases'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Purchases
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey={selectedMetric} fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Ordering Times</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={buyingPatterns}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Preferences & Top Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Preferences</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={categoryPreferences}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="category" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Popularity" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Top Customers</h3>
            <Users className="w-5 h-5 text-gray-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-sm font-medium text-gray-600 pb-3">Customer</th>
                  <th className="text-left text-sm font-medium text-gray-600 pb-3">Orders</th>
                  <th className="text-left text-sm font-medium text-gray-600 pb-3">Total Spent</th>
                  <th className="text-left text-sm font-medium text-gray-600 pb-3">Avg Order</th>
                  <th className="text-left text-sm font-medium text-gray-600 pb-3">Segment</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((customer, index) => (
                  <tr key={index} className="border-b border-gray-100 last:border-0">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{customer.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-gray-700">{customer.orders}</td>
                    <td className="py-3 text-sm font-medium text-gray-900">${customer.spent}</td>
                    <td className="py-3 text-sm text-gray-700">${customer.avgOrder.toFixed(2)}</td>
                    <td className="py-3">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        customer.segment === 'High Value'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {customer.segment}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* AI Behavior Predictions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Behavior Predictions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h4 className="font-semibold text-blue-900">Weekend Surge</h4>
            </div>
            <p className="text-sm text-blue-700">Saturday expected to see 32% increase in traffic. Prepare inventory for fresh produce and bakery items.</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-purple-600" />
              <h4 className="font-semibold text-purple-900">Churn Risk</h4>
            </div>
            <p className="text-sm text-purple-700">45 customers showing reduced engagement. Send personalized offers to re-engage before they leave.</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingBag className="w-5 h-5 text-green-600" />
              <h4 className="font-semibold text-green-900">Upsell Opportunity</h4>
            </div>
            <p className="text-sm text-green-700">872 customers likely to upgrade to premium membership based on purchase patterns.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
