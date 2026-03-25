import { Plus } from 'lucide-react';

export default function Claims() {
  const claims = [
    { id: '1', claimNumber: 'CLM-2026-001', date: '03/18/2026', load: 'LOAD-2395', type: 'Cargo Damage', amount: 5000, status: 'Under Review' },
    { id: '2', claimNumber: 'CLM-2026-002', date: '02/28/2026', load: 'LOAD-2380', type: 'Accident', amount: 12000, status: 'Approved' },
    { id: '3', claimNumber: 'CLM-2025-145', date: '12/15/2025', load: 'LOAD-2301', type: 'Theft', amount: 8500, status: 'Settled' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Track insurance claims and incidents</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          File New Claim
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Claim Number</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Load</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {claims.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{c.claimNumber}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{c.date}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{c.load}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{c.type}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${c.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    c.status === 'Settled' ? 'bg-green-100 text-green-800' : 
                    c.status === 'Approved' ? 'bg-blue-100 text-blue-800' : 
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {c.status}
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
