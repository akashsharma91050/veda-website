import { Globe, Tv } from "lucide-react";
import { FaAndroid, FaApple, FaGooglePlay, FaLinux, FaWindows } from "react-icons/fa";
import type { PlatformIconKey } from "@/data/downloads";

/** Renders the brand icon for a platform key (consistent across hubs). */
export function PlatformGlyph({
  icon,
  size = 20,
}: {
  icon: PlatformIconKey;
  size?: number;
}) {
  if (icon === "android") return <FaAndroid size={size} aria-hidden="true" />;
  if (icon === "play") return <FaGooglePlay size={size - 2} aria-hidden="true" />;
  if (icon === "windows") return <FaWindows size={size} aria-hidden="true" />;
  if (icon === "apple") return <FaApple size={size + 1} aria-hidden="true" />;
  if (icon === "linux") return <FaLinux size={size} aria-hidden="true" />;
  if (icon === "tv") return <Tv size={size} aria-hidden="true" />;
  return <Globe size={size} aria-hidden="true" />;
}
