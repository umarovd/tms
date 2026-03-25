import { Plus } from 'lucide-react';

export default function VendorBalances() {
  const balances = [
    { id: '1', vendor: 'Pilot Flying J', category: 'Fuel', balance: 0, lastPayment: '03/20/2026', nextDue: '-' },
    { id: '2', vendor: "Love's Travel Stops", category: 'Fuel', balance: 1250, lastPayment: '03/15/2026', nextDue: '04/01/2026' },
    { id: '3', vendor: 'Freightliner Repair', category: 'Maintenance', balance: 3400, lastPayment: '03/10/2026', nextDue: '04/05/2026' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6">
        <p className="text-gray-600">Track vendor balances and payment schedules</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Vendor</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Balance</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Last Payment</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Next Due</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {balances.map((b) => (
              <tr key={b.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{b.vendor}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.category}</td>
                <td className="px-6 py-4 text-sm font-medium">
                  <span className={b.balance > 0 ? 'text-red-600' : 'text-green-600'}>
                    ${b.balance.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.lastPayment}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{b.nextDue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
