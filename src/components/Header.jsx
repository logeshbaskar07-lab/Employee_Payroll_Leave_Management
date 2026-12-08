
import { Bell, Search } from "lucide-react";

function Header() {
  return (
    <header className="h-20 bg-white border-b flex items-center justify-between px-8">
      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Employee Management
        </h2>
        <p className="text-sm text-gray-400">
          Manage your workforce efficiently
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
          <Search size={17} />
          <input
            placeholder="Search..."
            className="outline-none w-32"
          />
        </div>

        <Bell size={20} />

        <div className="bg-emerald-100 text-emerald-800 rounded-full p-3 font-bold">
          VB
        </div>
      </div>
    </header>
  );
}

export default Header;
