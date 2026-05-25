import {
  Calendar,
  CalendarDays,
  Gift,
  Bell,
} from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      id: 1,
      number: 3,
      label: "Today",
      icon: <Calendar size={18} />,
      bg: "bg-purple-100",
      text: "text-purple-600",
    },
    {
      id: 2,
      number: 7,
      label: "This Week",
      icon: <CalendarDays size={18} />,
      bg: "bg-pink-100",
      text: "text-pink-600",
    },
    {
      id: 3,
      number: 15,
      label: "This Month",
      icon: <Calendar size={18} />,
      bg: "bg-orange-100",
      text: "text-orange-600",
    },
    {
      id: 4,
      number: 2,
      label: "Upcoming",
      icon: <Gift size={18} />,
      bg: "bg-blue-100",
      text: "text-blue-600",
    },
  ];

  return (
    <div className="mx-4 mt-4 bg-white rounded-3xl shadow-sm p-4">
      <div className="grid grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={item.id}
            className={`flex flex-col items-center ${
              index !== stats.length - 1
                ? "border-r border-gray-200"
                : ""
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.bg} ${item.text}`}
            >
              {item.icon}
            </div>

            <h3 className="mt-2 text-xl font-bold text-gray-900">
              {item.number}
            </h3>

            <p className="text-[11px] text-gray-500 text-center">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;