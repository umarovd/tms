import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Vendors() {
  const vendors = [
    { id: '1', name: 'Pilot Flying J', type: 'Fuel', contact: 'John Davis', phone: '+1 (555) 777-8888', balance: 0 },
    { id: '2', name: "Love's Travel Stops", type: 'Fuel', contact: 'Mary Wilson', phone: '+1 (555) 888-9999', balance: 1250 },
    { id: '3', name: 'Freightliner Repair', type: 'Maintenance', contact: 'Steve Miller', phone: '+1 (555) 999-0000', balance: 3400 },
  ];

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600">Manage vendor relationships</p>
        <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
          <Plus className="w-5 h-5" />
          New Vendor
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Contact</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Phone</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Balance</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {vendors.map((v) => (
              <tr key={v.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{v.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{v.type}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{v.contact}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{v.phone}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">${v.balance.toLocaleString()}</td>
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
