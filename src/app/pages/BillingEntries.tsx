import { Plus } from 'lucide-react';

export default function BillingEntries() {
  const entries = [
    { id: '1', date: '03/24/2026', load: 'LOAD-2403', customer: 'Amazon Logistics', amount: 2850, dueDate: '04/08/2026', status: 'Invoiced' },
    { id: '2', date: '03/22/2026', load: 'LOAD-2400', customer: 'Walmart Supply Chain', amount: 3200, dueDate: '04/06/2026', status: 'Invoiced' },
    { id: '3', date: '03/21/2026', load: 'LOAD-2398', customer: 'Target Distribution', amount: 1800, dueDate: '04/05/2026', status: 'Paid' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage billing and invoicing</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Billing Entry
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Load</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Due Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {entries.map((e) => (
              <tr key={e.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{e.date}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{e.load}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{e.customer}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${e.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{e.dueDate}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${e.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                    {e.status}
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
