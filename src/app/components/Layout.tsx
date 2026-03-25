import { Outlet, Link, useLocation } from 'react-router';
import { 
  Truck, Users, Building2, Package, Fuel, Car, CreditCard, 
  DollarSign, FileText, Receipt, TrendingUp, Calendar, 
  FileWarning, Kanban, Zap, Leaf, CheckSquare, Search, 
  Bell, Plus, ChevronDown
} from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const location = useLocation();
  const [notifications] = useState(3);

  const mainMenuItems = [
    { path: '/', icon: Truck, label: 'Loads' },
    { path: '/drivers', icon: Users, label: 'Drivers' },
    { path: '/customers', icon: Building2, label: 'Customers' },
    { path: '/vendors', icon: Package, label: 'Vendors' },
  ];

  const equipmentItems = [
    { path: '/trucks', icon: Truck, label: 'Trucks' },
    { path: '/trailers', icon: Car, label: 'Trailers' },
  ];

  const fuelItems = [
    { path: '/fuel-cards', icon: CreditCard, label: 'Fuel Cards' },
    { path: '/fuel-transactions', icon: Fuel, label: 'Fuel Transactions' },
  ];

  const accountingItems = [
    { path: '/payments', icon: DollarSign, label: 'Payments' },
    { path: '/expenses', icon: Receipt, label: 'Expenses' },
    { path: '/billing-entries', icon: FileText, label: 'Billing Entries' },
    { path: '/vendor-balances', icon: TrendingUp, label: 'Vendor Balances' },
    { path: '/scheduled-payments', icon: Calendar, label: 'Scheduled Payments' },
    { path: '/claims', icon: FileWarning, label: 'Claims' },
  ];

  const newItems = [
    { path: '/custom-boards', icon: Kanban, label: 'Custom Boards' },
    { path: '/automations', icon: Zap, label: 'No-code Automations' },
    { path: '/sustainability', icon: Leaf, label: 'Sustainability (CO₂)' },
    { path: '/tasks', icon: CheckSquare, label: 'Tasks & Assignments', badge: 'NEW' },
  ];

  const [equipmentOpen, setEquipmentOpen] = useState(true);
  const [fuelOpen, setFuelOpen] = useState(true);
  const [accountingOpen, setAccountingOpen] = useState(true);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const getPageTitle = () => {
    const route = location.pathname;
    if (route === '/') return 'Loads';
    if (route === '/drivers') return 'Drivers';
    if (route === '/customers') return 'Customers';
    if (route === '/vendors') return 'Vendors';
    if (route === '/trucks') return 'Trucks';
    if (route === '/trailers') return 'Trailers';
    if (route === '/fuel-cards') return 'Fuel Cards';
    if (route === '/fuel-transactions') return 'Fuel Transactions';
    if (route === '/driver-payroll') return 'Driver Payroll';
    if (route === '/payments') return 'Payments';
    if (route === '/expenses') return 'Expenses';
    if (route === '/billing-entries') return 'Billing Entries';
    if (route === '/vendor-balances') return 'Vendor Balances';
    if (route === '/scheduled-payments') return 'Scheduled Payments';
    if (route === '/claims') return 'Claims';
    if (route === '/custom-boards') return 'Custom Boards';
    if (route === '/automations') return 'No-code Automations';
    if (route === '/sustainability') return 'Sustainability Dashboard';
    if (route === '/tasks') return 'Tasks & Assignments';
    return 'Dashboard';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 bg-emerald-600">
          <div className="flex items-center gap-2 text-white">
            <Truck className="w-8 h-8" />
            <div>
              <div className="font-bold text-lg">SOFFIA</div>
              <div className="text-xs text-emerald-100">PRO</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {/* Main menu */}
          {mainMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive(item.path)
                  ? 'bg-emerald-50 text-emerald-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}

          {/* Equipment Section */}
          <div className="pt-4">
            <button
              onClick={() => setEquipmentOpen(!equipmentOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 w-full hover:text-gray-700"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${equipmentOpen ? 'rotate-0' : '-rotate-90'}`} />
              Equipment
            </button>
            {equipmentOpen && (
              <div className="space-y-1 mt-1">
                {equipmentItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 pl-10 rounded-xl transition-all ${
                      isActive(item.path)
                        ? 'bg-emerald-50 text-emerald-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Fuel Section */}
          <div className="pt-2">
            <button
              onClick={() => setFuelOpen(!fuelOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 w-full hover:text-gray-700"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${fuelOpen ? 'rotate-0' : '-rotate-90'}`} />
              Fuel
            </button>
            {fuelOpen && (
              <div className="space-y-1 mt-1">
                {fuelItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 pl-10 rounded-xl transition-all ${
                      isActive(item.path)
                        ? 'bg-emerald-50 text-emerald-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/driver-payroll"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              isActive('/driver-payroll')
                ? 'bg-emerald-50 text-emerald-600 font-medium'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <DollarSign className="w-5 h-5" />
            <span>Driver Payroll</span>
          </Link>

          {/* Accounting Section */}
          <div className="pt-2">
            <button
              onClick={() => setAccountingOpen(!accountingOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 w-full hover:text-gray-700"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${accountingOpen ? 'rotate-0' : '-rotate-90'}`} />
              Accounting
            </button>
            {accountingOpen && (
              <div className="space-y-1 mt-1">
                {accountingItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 pl-10 rounded-xl transition-all ${
                      isActive(item.path)
                        ? 'bg-emerald-50 text-emerald-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* New 2026 Section */}
          <div className="pt-4 border-t border-gray-200 mt-4">
            <div className="px-4 py-2 text-sm font-bold text-emerald-600 flex items-center gap-2">
              🚀 NEW 2026
            </div>
            {newItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive(item.path)
                    ? 'bg-emerald-50 text-emerald-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="flex-1 text-sm">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </nav>

        {/* Company info */}
        <div className="p-4 border-t border-gray-200 text-xs text-gray-600">
          <div className="font-medium text-gray-900">Umarov Transport</div>
          <div>Dushanbe, TJ • 18 trucks</div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
          
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-xl">
              <Bell className="w-6 h-6" />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>

            {/* User */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                AU
              </div>
              <div className="text-sm">
                <div className="font-medium text-gray-900">Alexey Umarov</div>
                <div className="text-gray-500">Administrator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
