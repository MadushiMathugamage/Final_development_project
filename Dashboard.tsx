import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign, Package, ShoppingCart, Zap, Brain } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 45000, costs: 32000 },
  { month: 'Feb', revenue: 52000, costs: 35000 },
  { month: 'Mar', revenue: 48000, costs: 33000 },
  { month: 'Apr', revenue: 61000, costs: 38000 },
  { month: 'May', revenue: 68000, costs: 40000 },
  { month: 'Jun', revenue: 75000, costs: 42000 },
];

const customerSegments = [
  { name: 'High Value', value: 35, color: '#10b981' },
  { name: 'Regular', value: 45, color: '#3b82f6' },
  { name: 'Occasional', value: 15, color: '#f59e0b' },
  { name: 'At Risk', value: 5, color: '#ef4444' },
];

const aiInsights = [
  { 
    title: 'Price Optimization Opportunity', 
    description: 'Organic vegetables can be priced 8% higher during weekends',
    impact: '+$2,400/week',
    type: 'pricing'
  },
  { 
    title: 'Customer Churn Alert', 
    description: '127 customers haven\'t purchased in 30 days. Auto-send personalized offers.',
    impact: 'Save 15% churn',
    type: 'behavior'
  },
  { 
    title: 'Stock Recommendation', 
    description: 'Demand for dairy products expected to increase 25% next week',
    impact: 'Prevent stockout',
    type: 'inventory'
  },
  { 
    title: 'Bundle Suggestion', 
    description: 'Customers buying pasta also purchase tomato sauce 78% of the time',
    impact: '+$1,800/week',
    type: 'recommendation'
  },
];

export function Dashboard() {
  const stats = [
    { 
      label: 'Total Revenue', 
      value: '$75,000', 
      change: '+12.5%', 
      trend: 'up',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    { 
      label: 'Active Customers', 
      value: '3,847', 
      change: '+8.2%', 
      trend: 'up',
      icon: Users,
      color: 'bg-blue-500'
    },
    { 
      label: 'Avg Order Value', 
      value: '$42.80', 
      change: '+5.3%', 
      trend: 'up',
      icon: ShoppingCart,
      color: 'bg-purple-500'
    },
    { 
      label: 'Products in Stock', 
      value: '1,245', 
      change: '-3.2%', 
      trend: 'down',
      icon: Package,
      color: 'bg-orange-500'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart & Customer Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue vs Costs</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue" />
              <Line type="monotone" dataKey="costs" stroke="#ef4444" strokeWidth={2} name="Costs" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Segments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={customerSegments}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {customerSegments.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">AI-Powered Insights</h3>
            <p className="text-blue-100 text-sm">Real-time recommendations to optimize your business</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiInsights.map((insight, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Zap className="w-5 h-5 text-yellow-300" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{insight.title}</h4>
                  <p className="text-sm text-blue-100 mb-2">{insight.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium bg-green-400/20 text-green-300 px-2 py-1 rounded">
                      {insight.impact}
                    </span>
                    <span className="text-xs text-blue-200 capitalize">{insight.type}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
