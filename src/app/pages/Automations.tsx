import { useState } from 'react';
import { Plus, Trash2, Zap, ArrowDown, X } from 'lucide-react';
import { toast } from 'sonner';

interface AutomationRule {
  id: string;
  ifCondition: string;
  thenAction: string;
  enabled: boolean;
}

export default function Automations() {
  const [rules, setRules] = useState<AutomationRule[]>([
    {
      id: '1',
      ifCondition: 'Load delayed > 2h',
      thenAction: 'Send SMS to customer',
      enabled: true,
    },
    {
      id: '2',
      ifCondition: 'Driver uploaded BOL',
      thenAction: 'Create invoice automatically',
      enabled: true,
    },
    {
      id: '3',
      ifCondition: 'Load status = Delivered',
      thenAction: 'Notify accounting team',
      enabled: true,
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIf, setSelectedIf] = useState('');
  const [selectedThen, setSelectedThen] = useState('');

  const ifConditions = [
    'Load delayed > 2h',
    'Driver uploaded BOL',
    'Load status = Delivered',
    'Load status = Assigned',
    'Fuel transaction > $500',
    'Driver submitted timesheet',
    'Payment received',
    'Invoice overdue > 7 days',
    'Truck maintenance due',
    'New load created',
  ];

  const thenActions = [
    'Send SMS to customer',
    'Send SMS to driver',
    'Send email to dispatcher',
    'Create invoice automatically',
    'Notify accounting team',
    'Update load status',
    'Assign to available driver',
    'Create task',
    'Send Slack notification',
    'Log to activity feed',
  ];

  const handleCreateRule = () => {
    if (!selectedIf || !selectedThen) {
      toast.error('Please select both condition and action');
      return;
    }

    const newRule: AutomationRule = {
      id: Date.now().toString(),
      ifCondition: selectedIf,
      thenAction: selectedThen,
      enabled: true,
    };

    setRules([...rules, newRule]);
    toast.success('Automation rule created successfully');
    setIsModalOpen(false);
    setSelectedIf('');
    setSelectedThen('');
  };

  const handleDelete = (id: string) => {
    setRules(rules.filter((r) => r.id !== id));
    toast.success('Rule deleted successfully');
  };

  const toggleRule = (id: string) => {
    setRules(
      rules.map((r) =>
        r.id === id ? { ...r, enabled: !r.enabled } : r
      )
    );
    toast.success('Rule status updated');
  };

  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <p className="text-gray-600">
            Create powerful automations without code
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          Create new "If → Then" rule
        </button>
      </div>

      <div className="grid gap-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Zap className={`w-5 h-5 ${rule.enabled ? 'text-emerald-600' : 'text-gray-400'}`} />
                </div>

                <div className="flex items-center gap-4 flex-1">
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1 uppercase font-semibold">
                      If
                    </div>
                    <div className="bg-blue-50 text-blue-900 px-4 py-2 rounded-xl font-medium">
                      {rule.ifCondition}
                    </div>
                  </div>

                  <ArrowDown className="w-6 h-6 text-gray-400 flex-shrink-0" />

                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1 uppercase font-semibold">
                      Then
                    </div>
                    <div className="bg-emerald-50 text-emerald-900 px-4 py-2 rounded-xl font-medium">
                      {rule.thenAction}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 ml-6">
                <button
                  onClick={() => toggleRule(rule.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    rule.enabled
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {rule.enabled ? 'Active' : 'Inactive'}
                </button>
                <button
                  onClick={() => handleDelete(rule.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {rules.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
            <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No automation rules yet
            </h3>
            <p className="text-gray-600 mb-6">
              Create your first automation to save time
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
            >
              Create Rule
            </button>
          </div>
        )}
      </div>

      {/* Create Rule Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full">
            <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Create Automation Rule
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase">
                  If (Trigger Condition)
                </label>
                <select
                  value={selectedIf}
                  onChange={(e) => setSelectedIf(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-blue-200 bg-blue-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-900 font-medium"
                >
                  <option value="">Select a trigger...</option>
                  {ifConditions.map((condition) => (
                    <option key={condition} value={condition}>
                      {condition}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-8 h-8 text-gray-400" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase">
                  Then (Action)
                </label>
                <select
                  value={selectedThen}
                  onChange={(e) => setSelectedThen(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-emerald-200 bg-emerald-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-emerald-900 font-medium"
                >
                  <option value="">Select an action...</option>
                  {thenActions.map((action) => (
                    <option key={action} value={action}>
                      {action}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateRule}
                  className="px-6 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Create Rule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
