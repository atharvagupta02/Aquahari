import React from "react";
import {
  FaLeaf,
  FaPaw,
  FaFish,
  FaHeartbeat,
  FaStethoscope,
} from "react-icons/fa";

// Keep these names identical to CASE_CATEGORIES in Admin.jsx
export const CASE_CATEGORIES = [
  {
    name: "Native Wildlife Cases",
    short: "Native Wildlife",
    description:
      "Native wildlife patients that needed specialised clinical care and management.",
    icon: FaLeaf,
  },
  {
    name: "Exotic Animal Clinical Cases",
    short: "Exotic Animals",
    description:
      "Complex clinical cases involving exotic and companion animals.",
    icon: FaPaw,
  },
  {
    name: "Aquatic & Fish Cases",
    short: "Aquatic & Fish",
    description:
      "Aquatic animals, fish health and challenging water-related conditions.",
    icon: FaFish,
  },
  {
    name: "Severe Trauma & Critical Emergencies",
    short: "Trauma & Emergencies",
    description:
      "Critical presentations, emergency management and difficult recovery journeys.",
    icon: FaHeartbeat,
  },
  {
    name: "Complex Medical Cases",
    short: "Complex Medical",
    description:
      "Difficult presentations needing investigation and long-term management.",
    icon: FaStethoscope,
  },
];

export function CategoryIcon({ category, className = "" }) {
  const found = CASE_CATEGORIES.find((c) => c.name === category);
  const Icon = found ? found.icon : FaStethoscope;
  return <Icon className={className} />;
}
