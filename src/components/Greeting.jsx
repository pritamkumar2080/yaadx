const Greeting = ({ name = "Bhavesh" }) => {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hour = today.getHours();

  let greeting = "Good Morning";

  if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17) {
    greeting = "Good Evening";
  }

  return (
    <div className="px-4 mt-2">
      <p className="text-purple-600 text-sm font-semibold">
        {greeting},
      </p>

      <h1 className="text-4xl font-bold text-gray-900 mt-1">
        {name} 👋
      </h1>

      <p className="text-gray-500 text-sm mt-1">
        {formattedDate}
      </p>
    </div>
  );
};

export default Greeting;