import { FolderOpen, MonitorPlay, Rocket, ShieldCheck, Wifi, Wrench, type LucideIcon } from "lucide-react";
import type { GuideCategoryId } from "@/data/guide";

/** Icon per guide category, shared by the Guide home and chapter pages. */
export const guideCategoryIcons: Record<GuideCategoryId, LucideIcon> = {
  start: Rocket,
  library: FolderOpen,
  watching: MonitorPlay,
  network: Wifi,
  privacy: ShieldCheck,
  fixes: Wrench,
};
