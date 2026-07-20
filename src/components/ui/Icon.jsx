import {
  PanelTopOpen,
  NotebookPen,
  Wifi,
  Droplet,
  Dumbbell,
  Gamepad2,
  Sofa,
  Utensils,
  Sparkles,
  WashingMachine,
  ShieldCheck,
  BatteryCharging,
  Square,
} from 'lucide-react';

/**
 * Icon-name → component map, so src/data/property.js can name icons as plain
 * strings and stay editable by someone who doesn't write React.
 * Adding an amenity? Import the Lucide icon here and add it to the map.
 */
const ICONS = {
  PanelTopOpen,
  NotebookPen,
  Wifi,
  Droplet,
  Dumbbell,
  Gamepad2,
  Sofa,
  Utensils,
  Sparkles,
  WashingMachine,
  ShieldCheck,
  BatteryCharging,
};

export default function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || Square;
  return <Cmp aria-hidden="true" {...props} />;
}
