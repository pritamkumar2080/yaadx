const HeroCard = () => {
  return (
    <div className="mx-4 mt-5 rounded-3xl bg-gradient-to-r from-purple-700 to-indigo-600 p-5 text-white shadow-lg">
      
      {/* Badge */}
      <div className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
        ✨ NEXT EVENT
      </div>

      {/* Content */}
      <div className="mt-4 flex items-center justify-between">
        
        {/* Left */}
        <div>
          <h2 className="text-2xl font-bold">
            Nikki Birthday 💖
          </h2>

          <p className="mt-2 text-sm text-purple-100">
            24 May 2026 (Saturday)
          </p>

          {/* Countdown */}
          <div className="mt-5 flex gap-3">
            
            <div className="text-center">
              <p className="text-xl font-bold">05</p>
              <span className="text-xs">Days</span>
            </div>

            <div className="text-center">
              <p className="text-xl font-bold">14</p>
              <span className="text-xs">Hours</span>
            </div>

            <div className="text-center">
              <p className="text-xl font-bold">32</p>
              <span className="text-xs">Min</span>
            </div>

            <div className="text-center">
              <p className="text-xl font-bold">18</p>
              <span className="text-xs">Sec</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroCard;