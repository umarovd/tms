import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Loads from "./pages/Loads";
import Drivers from "./pages/Drivers";
import Customers from "./pages/Customers";
import Vendors from "./pages/Vendors";
import Trucks from "./pages/Trucks";
import Trailers from "./pages/Trailers";
import FuelCards from "./pages/FuelCards";
import FuelTransactions from "./pages/FuelTransactions";
import DriverPayroll from "./pages/DriverPayroll";
import Payments from "./pages/Payments";
import Expenses from "./pages/Expenses";
import BillingEntries from "./pages/BillingEntries";
import VendorBalances from "./pages/VendorBalances";
import ScheduledPayments from "./pages/ScheduledPayments";
import Claims from "./pages/Claims";
import CustomBoards from "./pages/CustomBoards";
import Automations from "./pages/Automations";
import Sustainability from "./pages/Sustainability";
import Tasks from "./pages/Tasks";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Loads },
      { path: "drivers", Component: Drivers },
      { path: "customers", Component: Customers },
      { path: "vendors", Component: Vendors },
      { path: "trucks", Component: Trucks },
      { path: "trailers", Component: Trailers },
      { path: "fuel-cards", Component: FuelCards },
      { path: "fuel-transactions", Component: FuelTransactions },
      { path: "driver-payroll", Component: DriverPayroll },
      { path: "payments", Component: Payments },
      { path: "expenses", Component: Expenses },
      { path: "billing-entries", Component: BillingEntries },
      { path: "vendor-balances", Component: VendorBalances },
      { path: "scheduled-payments", Component: ScheduledPayments },
      { path: "claims", Component: Claims },
      { path: "custom-boards", Component: CustomBoards },
      { path: "automations", Component: Automations },
      { path: "sustainability", Component: Sustainability },
      { path: "tasks", Component: Tasks },
    ],
  },
]);
