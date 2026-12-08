
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Wallet,
  CalendarDays,
  ChartNoAxesCombined
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Employees", path: "/employees", icon: Users },
  { name: "Payroll", path: "/payroll", icon: Wallet },
  { name: "Leave Management", path: "/leaves", icon: CalendarDays },
  { name: "Reports", path: "/reports", icon: ChartNoAxesCombined }
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r p-5">
      <h1 className="text-2xl font-bold text-emerald-800 mb-10">
        PeoplePay
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl ${
                  isActive
                    ? "bg-emerald-100 text-emerald-800 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
