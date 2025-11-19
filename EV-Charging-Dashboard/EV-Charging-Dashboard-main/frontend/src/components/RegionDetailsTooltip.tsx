import React from "react";



interface ForecastData {
  regionCode : string;
  regionName: string;
  totalDemand: number;
  carbonIntensity: number;
  breakdown: {
    COL: number; // Coal
    NG: number; // Natural Gas
    NUC: number; // Nuclear
    OIL: number; // Petroleum
    SUN: number; // Solar
    WAT: number; // Hydroelectric
    WND: number; // Wind
    other: number; // Other
  };
}

interface RegionDetailsTooltipProps {
  regionIdentifier: string;
  x: number;
  y: number;
}

// mock function to load data, will replace with actual API call
// will also need to replace fake date with real updated date
const fetchRegionData = (fullRegionName: string): ForecastData => {
  switch (fullRegionName) {
    case "California (CAL)":
      return {
        regionCode : "CAL",
        regionName: "California (CAL)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Northwest (NW)":
      return {
        regionCode : "NW",
        regionName: "Northwest (NW)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "SW":
      return {
        regionCode : "SW",
        regionName: "Southwest (SW)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Texas (TEX)":
      return {
        regionCode : "TEX",
        regionName: "Texas (TEX)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Central (CENT)":
      return {
        regionCode : "CENT",
        regionName: "Central (CENT)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Midwest (MIDW)":
      return {
        regionCode : "MIDW",
        regionName: "Midwest (MIDW)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Tennessee (TEN)":
      return {
        regionCode : "TEN",
        regionName: "Tennessee (TEN)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Southeast (SE)":
      return {
        regionCode : "SE",
        regionName: "Southeast (SE)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Florida (FLA)":
      return {
        regionCode : "FLA",
        regionName: "Florida (FLA)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "Mid-Atlantic (MIDA)":
      return {
        regionCode : "MIDA",
        regionName: "Mid-Atlantic (MIDA)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "New York (NY)":
      return {
        regionCode : "NY",
        regionName: "New York (NY)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    case "New England (NE)":
      return {
        regionCode : "NE",
        regionName: "New England (NE)",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
    default:
      return {
        regionCode : "N/A",
        regionName: "Unknown Region",
        totalDemand: 45000,
        carbonIntensity: 600,
        breakdown: { 
            COL: 5000, 
            NG: 10000, 
            NUC: 5000,
            OIL: 2000, 
            SUN: 8000,
            WAT: 10000, 
            WND: 3000, 
            other: 2000
        },
      };
  }
};

const RegionDetailsTooltip: React.FC<RegionDetailsTooltipProps> = ({
  regionIdentifier,
  x,
  y,
}) => {
  // 3. Fetch or look up the detailed data based on the regionId
  const data = fetchRegionData(regionIdentifier);

  // Helper to format numbers with commas (e.g., 45,000)
  const formatNumber = (num: number) => num.toLocaleString();

  return (
    <div
      style={{
        position: "absolute", // Use 'absolute' relative to the map's parent div
        left: x + 20, // Offset for better visibility from cursor
        top: y + 20,
        backgroundColor: "rgba(30, 30, 30, 0.95)",
        color: "#ffffff",
        padding: "15px 20px",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: 400,
        zIndex: 100, // Ensure it's above the map
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
        pointerEvents: "none", // Allows mouse events to pass through to the map paths
        width: "250px", // Fixed width for better layout
      }}
    >
        
      <h3 style={{ margin: "0 0 10px 0", fontSize: "16px", fontWeight: 700 }}>
        {data.regionName} Forecast ☀️
      </h3>
      <p style={{ margin: "0 0 8px 0"}}>
        Total Estimated Demand (Next Day): {formatNumber(data.totalDemand)} MWh
      </p> 
      <p style={{ margin: "0 0 8px 0", borderBottom: "1px solid #444" }}>
        Total Estimated Carbon Intensity (Next Day): {data.carbonIntensity} gCO2eq/kWh
      </p> 
      <div style={{ paddingLeft: "10px" }}>
        <p style={{ margin: "4px 0" }}>
          Generation Breakdown:
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Coal Generation: {formatNumber(data.breakdown.COL)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Natural Gas Generation: {formatNumber(data.breakdown.NG)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Nuclear Generation: {formatNumber(data.breakdown.NUC)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Petroleum Generation: {formatNumber(data.breakdown.OIL)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Solar Generation: {formatNumber(data.breakdown.SUN)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Hydroelectric Generation: {formatNumber(data.breakdown.WAT)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4" }}>
          Predicted Wind Generation: {formatNumber(data.breakdown.WND)} MW
        </p>
        <p style={{ margin: "4px 0", fontSize: "13px", lineHeight: "1.4", opacity: 0.7 }}>
          Other Generation: {formatNumber(data.breakdown.other)} MW
        </p>
      </div>
    </div>
  );
};

export default RegionDetailsTooltip;