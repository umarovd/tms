import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function Trailers() {
  const trailers = [
    { id: '1', number: 'TRL-101', vin: '1GRAA06E14E123456', type: 'Dry Van', year: 2021, status: 'Active', location: 'Dallas, TX' },
    { id: '2', number: 'TRL-102', vin: '1GRAA06E14E123457', type: 'Refrigerated', year: 2022, status: 'Active', location: 'Phoenix, AZ' },
    { id: '3', number: 'TRL-103', vin: '1GRAA06E14E123458', type: 'Dry Van', year: 2020, status: 'Active', location: 'Portland, OR' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage your trailers</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Trailer
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Number</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">VIN</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Year</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Location</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {trailers.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{t.number}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.vin}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{t.type}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.year}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.location}</td>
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
