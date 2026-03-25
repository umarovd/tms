import { Plus } from 'lucide-react';

export default function FuelTransactions() {
  const transactions = [
    { id: '1', date: '03/24/2026', driver: 'John Smith', location: 'Pilot - Dallas, TX', gallons: 120, price: 3.45, total: 414, card: '**** 1234' },
    { id: '2', date: '03/23/2026', driver: 'Mike Johnson', location: "Love's - Phoenix, AZ", gallons: 115, price: 3.52, total: 404.80, card: '**** 5678' },
    { id: '3', date: '03/22/2026', driver: 'Sarah Williams', location: 'Flying J - Portland, OR', gallons: 110, price: 3.68, total: 404.80, card: '**** 9012' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Track fuel purchases and consumption</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Transaction
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Driver</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Location</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Gallons</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Price/Gal</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Total</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Card</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{t.date}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{t.driver}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.location}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{t.gallons} gal</td>
                <td className="px-6 py-4 text-sm text-gray-600">${t.price}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${t.total}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.card}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
