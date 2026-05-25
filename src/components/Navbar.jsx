import { Menu, Search, Bell } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-4">
      <button>
        <Menu size={24} />
      </button>

      <div className="flex items-center gap-4">
        <Search size={22} />
        
        <div className="relative">
          <Bell size={22} />
          
          <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 text-xs text-white bg-pink-500 rounded-full">
            3
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;