import {
  Activity,
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Lock,
  Radio,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Lock,
  Radio,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
};

export function DynamicIcon({
  name,
  className,
}: {
  name?: string | null;
  className?: string;
}) {
  const Icon = (name && ICON_MAP[name]) || Layers;
  return <Icon className={className} aria-hidden="true" />;
}
