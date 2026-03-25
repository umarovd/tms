import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function Trucks() {
  const trucks = [
    { id: '1', number: 'TRUCK-001', vin: '1HGBH41JXMN109186', make: 'Freightliner', model: 'Cascadia', year: 2022, status: 'Active', driver: 'John Smith' },
    { id: '2', number: 'TRUCK-002', vin: '1HGBH41JXMN109187', make: 'Volvo', model: 'VNL 760', year: 2021, status: 'Active', driver: 'Mike Johnson' },
    { id: '3', number: 'TRUCK-003', vin: '1HGBH41JXMN109188', make: 'Kenworth', model: 'T680', year: 2023, status: 'Active', driver: 'Sarah Williams' },
    { id: '4', number: 'TRUCK-004', vin: '1HGBH41JXMN109189', make: 'Peterbilt', model: '579', year: 2020, status: 'Maintenance', driver: '-' },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage your fleet of trucks</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Truck
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Number</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">VIN</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Make/Model</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Year</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Assigned Driver</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {trucks.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{t.number}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.vin}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{t.make} {t.model}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.year}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${t.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{t.driver}</td>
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
