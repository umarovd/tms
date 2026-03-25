import { Plus } from 'lucide-react';

export default function Expenses() {
  const expenses = [
    { id: '1', date: '03/23/2026', category: 'Fuel', description: 'Diesel - Dallas', vendor: 'Pilot Flying J', amount: 414, status: 'Approved' },
    { id: '2', date: '03/22/2026', category: 'Maintenance', description: 'Oil change TRUCK-004', vendor: 'Freightliner Repair', amount: 250, status: 'Approved' },
    { id: '3', date: '03/21/2026', category: 'Insurance', description: 'Monthly premium', vendor: 'Progressive Commercial', amount: 1200, status: 'Pending' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Track business expenses</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Expense
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Vendor</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {expenses.map((e) => (
              <tr key={e.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{e.date}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{e.category}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{e.description}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{e.vendor}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${e.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${e.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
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
