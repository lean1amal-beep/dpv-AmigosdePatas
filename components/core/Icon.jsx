"use client";

import {
  PawPrint,
  Scissors,
  Droplets,
  Wind,
  Sparkles,
  Truck,
  ShoppingBag,
  Heart,
  Star,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Camera,
  ChevronDown,
  ChevronRight,
  Check,
  Menu,
  X,
  Quote,
  Image as ImageIcon,
} from "lucide-react";

const ICONS = {
  "paw-print": PawPrint,
  scissors: Scissors,
  droplets: Droplets,
  wind: Wind,
  sparkles: Sparkles,
  truck: Truck,
  "shopping-bag": ShoppingBag,
  heart: Heart,
  star: Star,
  phone: Phone,
  "map-pin": MapPin,
  instagram: Camera,
  "message-circle": MessageCircle,
  clock: Clock,
  camera: Camera,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  check: Check,
  menu: Menu,
  x: X,
  quote: Quote,
  image: ImageIcon,
};

/** Monochrome icon from the brand's Lucide substitution set — always `currentColor`. */
export function Icon({ name = "paw-print", size = 20, style, ...rest }) {
  const Cmp = ICONS[name] || PawPrint;
  return (
    <span
      aria-hidden="true"
      data-icon={name}
      style={{ display: "inline-flex", flex: "none", width: size, height: size, lineHeight: 0, ...style }}
    >
      <Cmp size={size} strokeWidth={2} {...rest} />
    </span>
  );
}
