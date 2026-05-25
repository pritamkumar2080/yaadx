import { Cake, Heart, Star } from "lucide-react";

const EventCategories = () => {
  const categories = [
    {
      id: 1,
      title: "Birthday",
      emoji: "🎂",
      bg: "bg-pink-50",
    },
    {
      id: 2,
      title: "Anniversary",
      emoji: "💍",
      bg: "bg-purple-50",
    },
    {
      id: 3,
      title: "Valentine",
      emoji: "💗",
      bg: "bg-rose-50",
    },
    {
      id: 4,
      title: "Special Day",
      emoji: "⭐",
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="mx-4 mt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800 flex items-center gap-2">
          ✦ Event Categories
        </h2>

        <button className="text-purple-500 text-sm font-medium">
          View All
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-4 gap-3">
        {categories.map((item) => (
          <div
            key={item.id}
            className={`${item.bg} rounded-2xl p-3 flex flex-col items-center justify-center shadow-sm`}
          >
            <div className="text-5xl mb-2">
              {item.emoji}
            </div>

            <p className="text-sm font-medium text-gray-800 text-center">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventCategories;