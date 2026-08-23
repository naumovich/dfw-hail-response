import { ServiceCity } from "@/types/intake";

export const DFW_SERVICE_AREAS: ServiceCity[] = [
  {
    name: "Dallas",
    county: "Dallas County",
    popularZips: ["75201", "75204", "75219", "75225", "75230", "75248"],
    mobileDispatch: true,
    avgResponseTime: "Under 2 Hours"
  },
  {
    name: "Fort Worth",
    county: "Tarrant County",
    popularZips: ["76102", "76107", "76109", "76126", "76132", "76179"],
    mobileDispatch: true,
    avgResponseTime: "Under 2 Hours"
  },
  {
    name: "Plano",
    county: "Collin County",
    popularZips: ["75023", "75024", "75025", "75093", "75075"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  },
  {
    name: "Frisco",
    county: "Collin / Denton County",
    popularZips: ["75033", "75034", "75035", "75036"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  },
  {
    name: "Arlington",
    county: "Tarrant County",
    popularZips: ["76001", "76006", "76011", "76017", "76018"],
    mobileDispatch: true,
    avgResponseTime: "Under 2 Hours"
  },
  {
    name: "McKinney",
    county: "Collin County",
    popularZips: ["75070", "75071", "75072"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  },
  {
    name: "Grapevine / Southlake",
    county: "Tarrant / Denton County",
    popularZips: ["76051", "76092", "76034"],
    mobileDispatch: true,
    avgResponseTime: "Under 2 Hours"
  },
  {
    name: "Carrollton / Lewisville",
    county: "Denton / Dallas County",
    popularZips: ["75006", "75007", "75067", "75077"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  },
  {
    name: "Irving / Las Colinas",
    county: "Dallas County",
    popularZips: ["75038", "75039", "75062", "75063"],
    mobileDispatch: true,
    avgResponseTime: "Under 2 Hours"
  },
  {
    name: "Denton",
    county: "Denton County",
    popularZips: ["76201", "76205", "76208", "76210"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  },
  {
    name: "Allen / Fairview",
    county: "Collin County",
    popularZips: ["75002", "75013", "75069"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  },
  {
    name: "Rockwall / Rowlett",
    county: "Rockwall County",
    popularZips: ["75087", "75032", "75088", "75089"],
    mobileDispatch: true,
    avgResponseTime: "Same-Day Dispatch"
  }
];

export const INSURANCE_PROVIDERS = [
  "State Farm",
  "Progressive",
  "Geico",
  "Allstate",
  "USAA",
  "Liberty Mutual",
  "Farmers Insurance",
  "Travelers",
  "Nationwide",
  "American Family",
  "Chubb",
  "Texas Farm Bureau",
  "Other / Carrier Not Listed"
];
