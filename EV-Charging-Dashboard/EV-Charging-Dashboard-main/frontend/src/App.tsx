import BalancingAuthorityMap from "./components/BalancingAuthorityMap";
import MapOverlay from "./components/MapOverlay";

function App() {
  const handleSearch = (query: string) => {
    // Integrate with backend API
    console.log("Search query:", query);
  };

  const handleTimeChange = (dateTime: Date) => {
    // Integrate with backend API to fetch data for selected time
    console.log("Time changed:", dateTime);
  };

  const handleIntervalChange = (interval: "current" | "15-minutes") => {
    // Adjust API polling interval
    console.log("Interval changed:", interval);
  };

  return (
    <div 
      className="bg-black relative" 
      style={{ padding: 0, minHeight: "100vh" }}
      >
      <h1 className="text-3xl font-bold mb-6 text-center text-white pt-6">
        WattWindow - EV Charging Dashboard
      </h1>

      <div className="relative w-full">
        <BalancingAuthorityMap
          fillColor="#d0e8ff"
          strokeColor="#333"
        />
        <MapOverlay
          onSearch={handleSearch}
          onTimeChange={handleTimeChange}
          onIntervalChange={handleIntervalChange}
        />
      </div>
    </div>
  );
}

export default App;