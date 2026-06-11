import {
  Rocket,
  ClipboardList,
  Palette,
  Settings,
  FlaskConical,
  CloudUpload,
  GraduationCap,
  Lock,
  Stethoscope,
  Target,
  CalendarDays,
  Wallet,
  AlertTriangle,
  Users,
  type LucideIcon,
} from "lucide-react";

export const eapIconMap: Record<string, LucideIcon> = {
  rocket: Rocket,
  "clipboard-list": ClipboardList,
  palette: Palette,
  settings: Settings,
  "flask-conical": FlaskConical,
  "cloud-upload": CloudUpload,
  "graduation-cap": GraduationCap,
  lock: Lock,
};

export function EapIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = eapIconMap[name] ?? Settings;
  return <Icon className={className} aria-hidden />;
}

export { Stethoscope, Target, CalendarDays, Wallet, AlertTriangle, Users };
