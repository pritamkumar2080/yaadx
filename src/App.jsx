import Navbar from "./components/Navbar";
import Greeting from "./components/Greeting";
import HeroCard from "./components/HeroCard";
import StatsSection from "./components/StatsSection";
import EventCategories from "./components/EventCategories";
import TodayEvents from "./components/TodayEvents";

import BottomNavbar from "./components/BottomNavbar";



function App() {
  return (
    <div className="min-h-screen bg-[#f8f6ff]">
      <Navbar />
      <Greeting name="Bhavesh" />
            <HeroCard />
            <StatsSection />
            <EventCategories />
            <TodayEvents />
                  <BottomNavbar />
    </div>
  );
}

export default App;