import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Megaphone,
  Warehouse,
  Settings,
  HelpCircle,
  type LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.FC<LucideProps>> = {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Megaphone,
  Warehouse,
  Settings,
  HelpCircle,
};

interface IconMapperProps extends LucideProps {
  icon: string;
}

export function IconMapper({ icon, ...props }: IconMapperProps) {
  const IconComponent = iconMap[icon];
  if (!IconComponent) return null;
  return <IconComponent {...props} />;
}
