import { Plus } from 'lucide-react';

export default function DriverPayroll() {
  const payroll = [
    { id: '1', driver: 'John Smith', period: '03/01/26 - 03/15/26', miles: 3200, rate: 0.55, gross: 1760, deductions: 240, net: 1520, status: 'Paid' },
    { id: '2', driver: 'Mike Johnson', period: '03/01/26 - 03/15/26', miles: 2950, rate: 0.55, gross: 1622.50, deductions: 220, net: 1402.50, status: 'Paid' },
    { id: '3', driver: 'Sarah Williams', period: '03/16/26 - 03/25/26', miles: 1850, rate: 0.55, gross: 1017.50, deductions: 140, net: 877.50, status: 'Pending' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage driver payroll and compensation</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Payroll Entry
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Driver</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Period</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Miles</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Rate/Mile</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Gross</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Deductions</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Net Pay</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payroll.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{p.driver}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{p.period}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{p.miles.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-600">${p.rate}</td>
                <td className="px-6 py-4 text-sm text-gray-900">${p.gross.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-red-600">${p.deductions}</td>
                <td className="px-6 py-4 text-sm font-medium text-green-600">${p.net.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
