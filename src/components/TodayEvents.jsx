import { Gift, Heart, Cake, Clock3, Bell } from "lucide-react";

const TodayEvents = () => {
  const events = [
    {
      id: 1,
      title: "Buy Gift for Sister",
      time: "10:30 AM",
      tag: "Special Day",
      icon: <Gift size={20} />,
      iconBg: "bg-pink-100",
      iconColor: "text-pink-500",
      tagBg: "bg-pink-100",
      tagColor: "text-pink-500",
    },
    {
      id: 2,
      title: "Parents Anniversary Dinner",
      time: "7:00 PM",
      tag: "Anniversary",
      icon: <Heart size={20} />,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-500",
      tagBg: "bg-purple-100",
      tagColor: "text-purple-500",
    },
    {
      id: 3,
      title: "Best Friend Birthday Call",
      time: "9:00 PM",
      tag: "Birthday",
      icon: <Cake size={20} />,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-500",
      tagBg: "bg-orange-100",
      tagColor: "text-orange-500",
    },
  ];

  return (
    <div className="mx-4 mt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800">
          🎁 Today's Events
        </h2>

        <button className="text-purple-500 text-sm font-medium">
          View All 
        </button>
      </div>

      {/* Card */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        {events.map((event, index) => (
          <div
            key={event.id}
            className={`flex items-center justify-between p-4 ${
              index !== events.length - 1
                ? "border-b border-gray-100"
                : ""
            }`}
          >
            {/* Left */}
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${event.iconBg} ${event.iconColor}`}
              >
                {event.icon}
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 text-sm">
                  {event.title}
                </h3>

                <div className="flex items-center gap-1 mt-1 text-gray-500 text-xs">
                  <Clock3 size={12} />
                  <span>{event.time}</span>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${event.tagBg} ${event.tagColor}`}
              >
                {event.tag}
              </span>

              <Bell size={16} className="text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodayEvents;