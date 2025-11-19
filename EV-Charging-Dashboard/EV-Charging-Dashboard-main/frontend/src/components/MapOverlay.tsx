import React, { useState, useCallback } from "react";
import SearchBar from "./SearchBar";
import TimeFilter from "./TimeFilter";
import CarbonIntensityLegend from "./CarbonIntensityLegend";

interface MapOverlayProps {
  onSearch?: (query: string) => void;
  onTimeChange?: (dateTime: Date) => void;
  onIntervalChange?: (interval: "current" | "15-minutes") => void;
  // API data props - these will be populated from backend API
  carbonIntensityData?: Record<string, number>;
  searchResults?: string[]; 
}

const MapOverlay: React.FC<MapOverlayProps> = ({
  onSearch,
  onTimeChange,
  onIntervalChange,
  // carbonIntensityData, 
  // searchResults,
}) => {
  // Initialize with current time
  const [currentTime] = useState<Date>(new Date());

  // Handle search - this will call the API through parent component
  const handleSearch = useCallback(
    (query: string) => {
      if (onSearch) {
        onSearch(query);
      }
      // Integrate with API to fetch search results
    },
    [onSearch]
  );

  // Handle time change - this will call the API to fetch data for the selected time
  const handleTimeChange = useCallback(
    (dateTime: Date) => {
      if (onTimeChange) {
        onTimeChange(dateTime);
      }
      // Integrate with API to fetch carbon intensity data for the selected time
    },
    [onTimeChange]
  );

  // Handle interval change
  const handleIntervalChange = useCallback(
    (interval: "current" | "15-minutes") => {
      if (onIntervalChange) {
        onIntervalChange(interval);
      }
      // Adjust API polling interval based on selection
    },
    [onIntervalChange]
  );

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      <TimeFilter
        onTimeChange={handleTimeChange}
        onIntervalChange={handleIntervalChange}
        currentTime={currentTime}
      />
      <CarbonIntensityLegend
        minValue={0}
        maxValue={1500}
        unit="gCO2eq/kWh"
        title="Carbon intensity"
      />
    </>
  );
};

export default MapOverlay;

