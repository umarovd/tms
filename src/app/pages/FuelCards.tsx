import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function FuelCards() {
  const cards = [
    { id: '1', cardNumber: '**** 1234', driver: 'John Smith', status: 'Active', balance: 500, limit: 2000 },
    { id: '2', cardNumber: '**** 5678', driver: 'Mike Johnson', status: 'Active', balance: 750, limit: 2000 },
    { id: '3', cardNumber: '**** 9012', driver: 'Sarah Williams', status: 'Active', balance: 300, limit: 2000 },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage fuel cards</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Fuel Card
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Card Number</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Assigned Driver</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Current Balance</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Limit</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {cards.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{c.cardNumber}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{c.driver}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">{c.status}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">${c.balance}</td>
                <td className="px-6 py-4 text-sm text-gray-600">${c.limit}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil className="w-4 h-4" /></button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
