import {
  BatteryWarning,
  Box,
  Cable,
  Coffee,
  Cpu,
  CupSoda,
  FileWarning,
  FlaskConical,
  Leaf,
  Lightbulb,
  Milk,
  Package,
  Pill,
  Pizza,
  Receipt,
  Smartphone,
  SprayCan,
  Trash2,
  Utensils,
} from "lucide-react";
import type { WasteItem } from "../types";

interface WasteItemIconProps {
  iconKey: WasteItem["iconKey"];
  className?: string;
}

export function WasteItemIcon({
  iconKey,
  className = "h-8 w-8",
}: WasteItemIconProps) {
  switch (iconKey) {
    case "banana":
      return <Utensils className={className} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={className} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={className} aria-hidden="true" />;
    case "bottle":
      return <Milk className={className} aria-hidden="true" />;
    case "box":
      return <Box className={className} aria-hidden="true" />;
    case "can":
      return <CupSoda className={className} aria-hidden="true" />;
    case "glass":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "battery":
      return <BatteryWarning className={className} aria-hidden="true" />;
    case "pill":
      return <Pill className={className} aria-hidden="true" />;
    case "spray":
      return <SprayCan className={className} aria-hidden="true" />;
    case "cable":
      return <Cable className={className} aria-hidden="true" />;
    case "phone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "bulb":
      return <Lightbulb className={className} aria-hidden="true" />;
    case "chip":
      return <Cpu className={className} aria-hidden="true" />;
    case "pizza":
      return <Pizza className={className} aria-hidden="true" />;
    case "sachet":
      return <Package className={className} aria-hidden="true" />;
    case "diaper":
      return <Trash2 className={className} aria-hidden="true" />;
    case "tissue":
      return <FileWarning className={className} aria-hidden="true" />;
    case "cup":
      return <CupSoda className={className} aria-hidden="true" />;
    case "receipt":
      return <Receipt className={className} aria-hidden="true" />;
    default:
      return <Package className={className} aria-hidden="true" />;
  }
}
