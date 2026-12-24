import {
  HardHat,
  Wrench,
  Stethoscope,
  Sprout,
  ShoppingCart,
  UtensilsCrossed,
  ShieldCheck,
} from 'lucide-react';
import type { ServiceSector } from '../data/siteData';

const ICON_MAP = {
  HardHat,
  Wrench,
  Stethoscope,
  Sprout,
  ShoppingCart,
  UtensilsCrossed,
  ShieldCheck,
};

interface SectorIconProps {
  name: ServiceSector['icon'];
  className?: string;
}

export function SectorIcon({ name, className = 'h-5 w-5' }: SectorIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} />;
}
