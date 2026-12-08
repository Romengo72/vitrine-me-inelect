export interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  sparklineData: number[];
  sparklineColor: string;
}

export const metricsData: MetricCard[] = [
  {
    title: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1% from last month',
    changeType: 'positive',
    sparklineData: [12000, 15000, 13000, 18000, 22000, 45231],
    sparklineColor: '#3b82f6',
  },
  {
    title: 'Orders',
    value: '2,350',
    change: '+15.2% from last month',
    changeType: 'positive',
    sparklineData: [1800, 1900, 2100, 2000, 2200, 2350],
    sparklineColor: '#8b5cf6',
  },
  {
    title: 'Products Sold',
    value: '1,234',
    change: '+8.4% from last month',
    changeType: 'positive',
    sparklineData: [900, 950, 1000, 1100, 1150, 1234],
    sparklineColor: '#22c55e',
  },
  {
    title: 'Customers',
    value: '892',
    change: '+12.7% from last month',
    changeType: 'positive',
    sparklineData: [700, 720, 750, 800, 840, 892],
    sparklineColor: '#f59e0b',
  },
];

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}

export const revenueData: MonthlyRevenue[] = [
  { month: 'Jan', revenue: 12000 },
  { month: 'Feb', revenue: 15000 },
  { month: 'Mar', revenue: 13000 },
  { month: 'Apr', revenue: 18000 },
  { month: 'May', revenue: 22000 },
  { month: 'Jun', revenue: 25000 },
  { month: 'Jul', revenue: 20000 },
  { month: 'Aug', revenue: 28000 },
  { month: 'Sep', revenue: 24000 },
  { month: 'Oct', revenue: 30000 },
  { month: 'Nov', revenue: 35000 },
  { month: 'Dec', revenue: 45231 },
];

export interface TopProduct {
  id: number;
  name: string;
  category: string;
  sold: number;
  barWidth: number;
  barColor: string;
}

export const topProducts: TopProduct[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', sold: 234, barWidth: 85, barColor: '#3b82f6' },
  { id: 2, name: 'Smart Watch Pro', category: 'Electronics', sold: 189, barWidth: 70, barColor: '#8b5cf6' },
  { id: 3, name: 'Running Shoes', category: 'Fashion', sold: 156, barWidth: 58, barColor: '#22c55e' },
  { id: 4, name: 'Yoga Mat', category: 'Fitness', sold: 124, barWidth: 46, barColor: '#f59e0b' },
  { id: 5, name: 'Coffee Maker', category: 'Home', sold: 98, barWidth: 36, barColor: '#ef4444' },
];

export interface Order {
  id: string;
  product: string;
  customer: string;
  date: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

export const recentOrders: Order[] = [
  { id: '#ORD-001', product: 'Wireless Headphones', customer: 'John Smith', date: 'Dec 24, 2024', amount: '$129.99', status: 'Completed' },
  { id: '#ORD-002', product: 'Smart Watch Pro', customer: 'Sarah Johnson', date: 'Dec 23, 2024', amount: '$299.99', status: 'Pending' },
  { id: '#ORD-003', product: 'Running Shoes', customer: 'Mike Brown', date: 'Dec 23, 2024', amount: '$89.99', status: 'Completed' },
  { id: '#ORD-004', product: 'Yoga Mat', customer: 'Emily Davis', date: 'Dec 22, 2024', amount: '$45.99', status: 'Cancelled' },
  { id: '#ORD-005', product: 'Coffee Maker', customer: 'Chris Wilson', date: 'Dec 22, 2024', amount: '$79.99', status: 'Completed' },
];

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export const categoryData: CategoryData[] = [
  { name: 'Electronics', value: 35, color: '#3b82f6' },
  { name: 'Fashion', value: 25, color: '#8b5cf6' },
  { name: 'Home', value: 20, color: '#22c55e' },
  { name: 'Fitness', value: 12, color: '#f59e0b' },
  { name: 'Other', value: 8, color: '#ef4444' },
];

export const NAV_ITEMS = [
  { icon: 'LayoutDashboard', label: 'Dashboard', active: true },
  { icon: 'ShoppingCart', label: 'Orders', active: false },
  { icon: 'Package', label: 'Products', active: false },
  { icon: 'Users', label: 'Customers', active: false },
  { icon: 'BarChart3', label: 'Analytics', active: false },
  { icon: 'Megaphone', label: 'Marketing', active: false },
  { icon: 'Warehouse', label: 'Inventory', active: false },
];

export const NAV_BOTTOM_ITEMS = [
  { icon: 'Settings', label: 'Settings', active: false },
  { icon: 'HelpCircle', label: 'Help', active: false },
];
