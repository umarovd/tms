import { useState } from 'react';
import { Plus, Pencil, Trash2, Paperclip } from 'lucide-react';
import { toast } from 'sonner';
import EditLoadModal from '../components/EditLoadModal';

interface Load {
  id: string;
  load: string;
  date: string;
  driver: string;
  broker: string;
  po: string;
  pickup: string;
  delivery: string;
  rate: number;
  completed: string;
  status: 'Delivered' | 'In Transit' | 'Assigned' | 'Negotiating';
  attachments: number;
}

export default function Loads() {
  const [loads, setLoads] = useState<Load[]>([
    {
      id: '1',
      load: 'LOAD-2403',
      date: '03/20/2026',
      driver: 'John Smith',
      broker: 'CH Robinson',
      po: 'PO-89234',
      pickup: 'Chicago, IL',
      delivery: 'Dallas, TX',
      rate: 2850,
      completed: '03/22/2026',
      status: 'Delivered',
      attachments: 3,
    },
    {
      id: '2',
      load: 'LOAD-2404',
      date: '03/21/2026',
      driver: 'Mike Johnson',
      broker: 'TQL',
      po: 'PO-89235',
      pickup: 'Los Angeles, CA',
      delivery: 'Phoenix, AZ',
      rate: 1200,
      completed: '03/23/2026',
      status: 'In Transit',
      attachments: 2,
    },
    {
      id: '3',
      load: 'LOAD-2405',
      date: '03/22/2026',
      driver: 'Sarah Williams',
      broker: 'Coyote Logistics',
      po: 'PO-89236',
      pickup: 'Seattle, WA',
      delivery: 'Portland, OR',
      rate: 850,
      completed: '03/24/2026',
      status: 'Assigned',
      attachments: 1,
    },
    {
      id: '4',
      load: 'LOAD-2406',
      date: '03/23/2026',
      driver: 'Unassigned',
      broker: 'Landstar',
      po: 'PO-89237',
      pickup: 'Miami, FL',
      delivery: 'Atlanta, GA',
      rate: 1400,
      completed: '-',
      status: 'Negotiating',
      attachments: 0,
    },
  ]);

  const [editingLoad, setEditingLoad] = useState<Load | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddNew = () => {
    const newLoad: Load = {
      id: Date.now().toString(),
      load: `LOAD-${2400 + loads.length + 1}`,
      date: new Date().toLocaleDateString('en-US'),
      driver: 'Unassigned',
      broker: '',
      po: '',
      pickup: '',
      delivery: '',
      rate: 0,
      completed: '-',
      status: 'Negotiating',
      attachments: 0,
    };
    setEditingLoad(newLoad);
    setIsModalOpen(true);
  };

  const handleEdit = (load: Load) => {
    setEditingLoad(load);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setLoads(loads.filter((l) => l.id !== id));
    toast.success('Load deleted successfully');
  };

  const handleSave = (updatedLoad: Load) => {
    if (loads.find((l) => l.id === updatedLoad.id)) {
      setLoads(loads.map((l) => (l.id === updatedLoad.id ? updatedLoad : l)));
      toast.success('Load updated successfully');
    } else {
      setLoads([...loads, updatedLoad]);
      toast.success('Load created successfully');
    }
    setIsModalOpen(false);
    setEditingLoad(null);
  };

  const getStatusColor = (status: Load['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Assigned':
        return 'bg-purple-100 text-purple-800';
      case 'Negotiating':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <p className="text-gray-600">
            Manage all your loads and shipments
          </p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          New Load
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Load
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Driver
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Broker
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  PO #
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Pickup
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Delivery
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Rate
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Completed
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Attachments
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loads.map((load) => (
                <tr
                  key={load.id}
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => handleEdit(load)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-medium text-gray-900">{load.load}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {load.driver}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.broker}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.po}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.pickup}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.delivery}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${load.rate.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.completed}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        load.status
                      )}`}
                    >
                      {load.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {load.attachments > 0 && (
                      <div className="flex items-center gap-1">
                        <Paperclip className="w-4 h-4" />
                        {load.attachments}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(load);
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(load.id);
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && editingLoad && (
        <EditLoadModal
          load={editingLoad}
          onSave={handleSave}
          onClose={() => {
            setIsModalOpen(false);
            setEditingLoad(null);
          }}
        />
      )}
    </div>
  );
}
