export interface Metric {
  label: string;
  value: string;
  targetNumber: number;
  suffix: string;
  decimals?: number;
  description: string;
}

export const metrics: Metric[] = [
  {
    label: "Water Savings",
    value: "32%",
    targetNumber: 32,
    suffix: "%",
    description: "Reduction in consumption via dynamic IoT irrigation telemetry."
  },
  {
    label: "Yield Increase",
    value: "24%",
    targetNumber: 24,
    suffix: "%",
    description: "Enhanced harvest outcomes via precision soil-nutrient profiling."
  },
  {
    label: "Detection Accuracy",
    value: "91%",
    targetNumber: 91,
    suffix: "%",
    description: "Early-stage pest and pathogen visual recognition accuracy."
  },
  {
    label: "Edge Response Time",
    value: "<2s",
    targetNumber: 2,
    suffix: "s",
    description: "Latency for localized automated valve & switch controls."
  },
  {
    label: "Connected Farms",
    value: "1,240+",
    targetNumber: 1240,
    suffix: "+",
    description: "Active enterprise and cooperative agriculture deployments globally."
  }
];

export const clientSuccessStories = [
  {
    farmName: "Val Verde Orchards",
    location: "California, USA",
    size: "4,200 Hectares",
    crop: "Almonds & Grapes",
    quote: "Agrinex cut our water usage by over a third while increasing overall nut quality. The digital twin feels like looking at our farm from space with absolute X-ray vision.",
    author: "Elena Vasquez, VP of Agricultural Operations",
    metrics: ["34% Water Saved", "18% Crop Yield Gain"]
  },
  {
    farmName: "Sonne Farms",
    location: "Bavaria, Germany",
    size: "820 Hectares",
    crop: "Organic Wheat & Hops",
    quote: "With the changing weather patterns in Europe, crop security is our highest concern. Agrinex's predictive alerts saved our hops crops from early blight twice this season.",
    author: "Dieter Sonne, Master Grower",
    metrics: ["98% Crop Loss Avoidance", "100% Traceability Score"]
  }
];
