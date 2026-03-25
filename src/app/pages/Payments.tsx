import { Plus } from 'lucide-react';

export default function Payments() {
  const payments = [
    { id: '1', date: '03/24/2026', type: 'Invoice', customer: 'Amazon Logistics', load: 'LOAD-2403', amount: 2850, status: 'Received' },
    { id: '2', date: '03/22/2026', type: 'Invoice', customer: 'Walmart Supply Chain', load: 'LOAD-2400', amount: 3200, status: 'Pending' },
    { id: '3', date: '03/20/2026', type: 'Invoice', customer: 'Target Distribution', load: 'LOAD-2398', amount: 1800, status: 'Received' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Track incoming payments</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          Record Payment
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Load</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{p.date}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{p.type}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{p.customer}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{p.load}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${p.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status === 'Received' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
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
