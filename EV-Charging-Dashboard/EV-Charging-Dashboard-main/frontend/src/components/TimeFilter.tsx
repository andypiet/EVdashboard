import React, { useState, useEffect } from "react";

interface TimeFilterProps {
  onTimeChange: (dateTime: Date) => void;
  onIntervalChange?: (interval: "current" | "15-minutes") => void;
  currentTime?: Date;
}

const TimeFilter: React.FC<TimeFilterProps> = ({
  onTimeChange,
  onIntervalChange,
  currentTime,
}) => {
  // Initialize with actual current time
  const [selectedTime, setSelectedTime] = useState<Date>(currentTime || new Date());
  const [isPlaying, setIsPlaying] = useState(false);
  const [interval, setIntervalType] = useState<"current" | "15-minutes">("current");

  // Update selectedTime when currentTime prop changes
  useEffect(() => {
    if (currentTime) {
      setSelectedTime(currentTime);
    }
  }, [currentTime]);

  // Format date for display - match the reference image format
  const formatDateTime = (date: Date) => {
    // Get timezone abbreviation
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const tzAbbr = date.toLocaleString("en-US", { timeZoneName: "short" }).split(" ").pop() || "EST";
    
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }) + ` ${tzAbbr}`;
  };

  // Generate timeline markers
  const generateTimelineMarkers = () => {
    const markers = [];
    const now = new Date();
    const startDate = new Date(now);
    startDate.setDate(startDate.getDate() - 1);
    const endDate = new Date(now);

    // Generate markers for the past 24 hours
    for (let i = 0; i <= 24; i++) {
      const markerDate = new Date(startDate);
      markerDate.setHours(startDate.getHours() + i);
      markers.push(markerDate);
    }

    return markers;
  };

  const timelineMarkers = generateTimelineMarkers();

  // Handle play/pause
  useEffect(() => {
  let intervalId: ReturnType<typeof setInterval> | null = null;

  if (isPlaying) {
    intervalId = setInterval(() => {
      setSelectedTime((prev) => {
        const next = new Date(prev);
        next.setMinutes(next.getMinutes() + 15);
        onTimeChange(next);
        return next;
      });
    }, 1000); // Update every second for smooth playback
  }

  return () => {
    if (intervalId) clearInterval(intervalId);
  };
}, [isPlaying, onTimeChange]);

  const handleIntervalChange = (newInterval: "current" | "15-minutes") => {
    setIntervalType(newInterval);
    // When "Current" is clicked, reset to current time
    if (newInterval === "current") {
      const now = new Date();
      setSelectedTime(now);
      onTimeChange(now);
      setIsPlaying(false);
    }
    if (onIntervalChange) {
      onIntervalChange(newInterval);
    }
  };

  const handlePrevious = () => {
    const prev = new Date(selectedTime);
    prev.setMinutes(prev.getMinutes() - 15);
    setSelectedTime(prev);
    onTimeChange(prev);
    setIsPlaying(false);
  };

  const handleNext = () => {
    const next = new Date(selectedTime);
    next.setMinutes(next.getMinutes() + 15);
    setSelectedTime(next);
    onTimeChange(next);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimelineClick = (date: Date) => {
    setSelectedTime(date);
    onTimeChange(date);
    setIsPlaying(false);
  };

  return (
    <div className="absolute bottom-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-3 min-w-[500px] max-w-[90%] pointer-events-auto">
      {/* Date/Time Display */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-gray-800">
          <span className="text-sm font-medium">
            {formatDateTime(selectedTime)}
          </span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Interval Buttons */}
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => handleIntervalChange("current")}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            interval === "current"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12z" />
              <path d="M10 5v5l4 2" />
            </svg>
            Current
          </span>
        </button>
        <button
          onClick={() => handleIntervalChange("15-minutes")}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            interval === "15-minutes"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          <span className="flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12z" />
              <path d="M10 5v5l4 2" />
            </svg>
            15-Minutes
          </span>
        </button>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="flex items-center gap-2">
          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            className="p-2 rounded hover:bg-gray-200 transition-colors"
            aria-label="Previous"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Timeline Slider */}
          <div className="flex-1 relative h-12 bg-gray-100 rounded">
            <div className="absolute inset-0 flex items-center">
              {timelineMarkers.map((marker, index) => {
                const hours = marker.getHours();
                const isMajorMarker = hours % 6 === 0;
                const isSelected =
                  Math.abs(selectedTime.getTime() - marker.getTime()) <
                  30 * 60 * 1000; // Within 30 minutes

                return (
                  <div
                    key={index}
                    className="absolute cursor-pointer"
                    style={{
                      left: `${(index / timelineMarkers.length) * 100}%`,
                      transform: "translateX(-50%)",
                    }}
                    onClick={() => handleTimelineClick(marker)}
                  >
                    <div
                      className={`w-1 ${
                        isMajorMarker ? "h-8" : "h-4"
                      } bg-gray-400 rounded ${
                        isSelected ? "bg-blue-500 w-2" : ""
                      }`}
                    />
                    {isMajorMarker && (
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                        {marker.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                        <br />
                        {marker.toLocaleTimeString("en-US", {
                          hour: "numeric",
                          hour12: true,
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="p-2 rounded hover:bg-gray-200 transition-colors"
            aria-label="Next"
          >
            <svg
              className="w-5 h-5 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Play/Pause Button */}
          <button
            onClick={handlePlayPause}
            className="p-2 rounded hover:bg-gray-200 transition-colors"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <svg
                className="w-5 h-5 text-gray-700"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-gray-700"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimeFilter;

