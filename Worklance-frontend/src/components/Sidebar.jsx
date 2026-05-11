import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, Users, FolderKanban, Flag, 
  Receipt, CreditCard, ShieldCheck, Files, Settings 
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Clients", icon: Users, path: "/clients" },
  { name: "Projects", icon: FolderKanban, path: "/projects" },
  { name: "Milestones", icon: Flag, path: "/milestones" },
  { name: "Invoices", icon: Receipt, path: "/invoices" },
  { name: "Payments", icon: CreditCard, path: "/payments" },
  { name: "Proofs", icon: ShieldCheck, path: "/proofs" },
  { name: "Files", icon: Files, path: "/files" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-white border-r border-gray-100 h-full p-4 flex flex-col">
      <div className="flex items-center gap-2 px-3 mb-10">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">W</div>
        <h1 className="text-xl font-bold text-gray-800">Worklance</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-gray-400"}`} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile فـ Sidebar تحت بحال التصويرة */}
      <div className="mt-auto border-t border-gray-100 pt-4 flex items-center gap-3 px-3">
        <div className="w-10 h-10 rounded-full bg-gray-200"></div>
        <div>
          <p className="text-sm font-bold text-gray-800">Yassine Dev</p>
          <p className="text-xs text-gray-500">Freelancer</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;