import {
  Building2,
  Code2,
  Globe,
  Smartphone,
  Sofa,
  Trees,
  type LucideIcon,
} from "lucide-react";
import type { ComponentProps } from "react";

// Map of icon names used in the data files -> lucide-react components.
const iconMap: Record<string, LucideIcon> = {
  Building2,
  Code2,
  Globe,
  Smartphone,
  Sofa,
  Trees,
};

type IconProps = Omit<ComponentProps<LucideIcon>, "ref"> & {
  name: string;
};

export function Icon({ name, ...rest }: IconProps) {
  const Cmp = iconMap[name] ?? Building2;
  return <Cmp {...rest} />;
}
