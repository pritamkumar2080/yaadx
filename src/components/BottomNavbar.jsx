import {
  House,
  CalendarDays,
  Bell,
  User,
  Plus,
} from "lucide-react";

const BottomNavbar = () => {
  return (

    <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[20px] shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-around py-3">

        {/* Home */}
        <div className="flex flex-col items-center text-purple-600">
          <House size={22} />
          <span className="text-xs mt-1">Home</span>
        </div>

        {/* Calendar */}
        <div className="flex flex-col items-center text-gray-500">
          <CalendarDays size={22} />
          <span className="text-xs mt-1">Calendar</span>
        </div>

        {/* Add Button */}
        <div className="-mt-6">
          <button className="h-14 w-14 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-xl">
            <Plus size={28} />
          </button>
        </div>

        {/* Reminder */}
        <div className="flex flex-col items-center text-gray-500">
          <Bell size={22} />
          <span className="text-xs mt-1">Reminder</span>
        </div>

        {/* Profile */}
        <div className="flex flex-col items-center text-gray-500">
          <User size={22} />
          <span className="text-xs mt-1">Profile</span>
        </div>

      </div>
    </div>
  );
};

export default BottomNavbar;