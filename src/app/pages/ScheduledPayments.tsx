import { Plus } from 'lucide-react';

export default function ScheduledPayments() {
  const payments = [
    { id: '1', payee: 'Progressive Insurance', amount: 1200, frequency: 'Monthly', nextDue: '04/01/2026', autoDebit: true },
    { id: '2', payee: 'Freightliner Finance', amount: 2500, frequency: 'Monthly', nextDue: '04/05/2026', autoDebit: true },
    { id: '3', payee: 'Fuel Card Statement', amount: 8500, frequency: 'Weekly', nextDue: '03/28/2026', autoDebit: false },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage recurring payments and deductions</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          Schedule Payment
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Payee</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Frequency</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Next Due</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Auto-Debit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{p.payee}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${p.amount.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{p.frequency}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{p.nextDue}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.autoDebit ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {p.autoDebit ? 'Yes' : 'No'}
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
