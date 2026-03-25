import { Leaf, Download, TrendingDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { toast } from 'sonner';

export default function Sustainability() {
  const monthlyData = [
    { month: 'Oct', fuel: 2850, co2: 7.6 },
    { month: 'Nov', fuel: 3100, co2: 8.3 },
    { month: 'Dec', fuel: 2950, co2: 7.9 },
    { month: 'Jan', fuel: 3200, co2: 8.6 },
    { month: 'Feb', fuel: 2900, co2: 7.8 },
    { month: 'Mar', fuel: 3134, co2: 8.4 },
  ];

  const currentMonthFuel = 3134; // liters
  const co2PerLiter = 2.68; // kg CO₂ per liter diesel
  const totalCO2 = currentMonthFuel * co2PerLiter; // kg
  const totalCO2Tonnes = (totalCO2 / 1000).toFixed(1); // tonnes

  const handleDownloadReport = () => {
    toast.success('PDF report downloaded');
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <p className="text-gray-600">
          Track your environmental impact and carbon footprint
        </p>
      </div>

      {/* Main CO₂ Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl shadow-lg p-8 mb-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-8 h-8" />
              <h2 className="text-2xl font-bold">CO₂ Emissions This Month</h2>
            </div>
            <div className="text-6xl font-bold mb-4">{totalCO2Tonnes} t</div>
            <div className="text-emerald-100 text-lg">
              CO₂ emissions from fuel consumption
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
            <div className="text-emerald-100 text-sm mb-2">Compared to last month</div>
            <div className="flex items-center gap-2 text-2xl font-bold">
              <TrendingDown className="w-6 h-6" />
              -7.2%
            </div>
          </div>
        </div>
      </div>

      {/* Formula Explanation */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Calculation Formula
        </h3>
        <div className="bg-gray-50 rounded-xl p-6 font-mono text-sm">
          <div className="mb-4">
            <div className="text-gray-600 mb-2">Formula:</div>
            <div className="text-lg font-bold text-gray-900">
              CO₂ (kg) = Fuel consumed (liters) × 2.68
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <div className="text-gray-600 mb-2">This Month:</div>
            <div className="text-gray-900 space-y-1">
              <div>Fuel consumed: {currentMonthFuel.toLocaleString()} liters</div>
              <div>CO₂ factor: {co2PerLiter} kg per liter (diesel)</div>
              <div className="font-bold text-emerald-600 text-lg mt-2">
                = {currentMonthFuel.toLocaleString()} × {co2PerLiter} = {totalCO2.toLocaleString()} kg ≈ {totalCO2Tonnes} tonnes
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* CO₂ Trend Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            CO₂ Emissions Trend (tonnes)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="co2"
                stroke="#10b981"
                strokeWidth={3}
                name="CO₂ (tonnes)"
                dot={{ fill: '#10b981', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Fuel Consumption Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Fuel Consumption (liters)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                }}
              />
              <Legend />
              <Bar
                dataKey="fuel"
                fill="#3b82f6"
                name="Fuel (liters)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-1">Total Distance</div>
          <div className="text-3xl font-bold text-gray-900 mb-2">
            48,350 mi
          </div>
          <div className="text-sm text-emerald-600">This month</div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-1">Avg MPG</div>
          <div className="text-3xl font-bold text-gray-900 mb-2">6.2</div>
          <div className="text-sm text-emerald-600">+0.3 vs last month</div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-1">Trees Needed</div>
          <div className="text-3xl font-bold text-gray-900 mb-2">168</div>
          <div className="text-sm text-gray-600">To offset emissions</div>
        </div>
      </div>

      {/* Download Report Button */}
      <div className="flex justify-end">
        <button
          onClick={handleDownloadReport}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
        >
          <Download className="w-5 h-5" />
          Download PDF Report
        </button>
      </div>
    </div>
  );
}
