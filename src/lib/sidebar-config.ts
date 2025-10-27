import {
  Calendar,
  Clock,
  Eye,
  BookOpen,
  Package,
  Plus,
  User,
  Camera,
  Star,
  Upload,
  Link2,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  FileText,
  Users,
} from "lucide-react";

export interface MenuItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface SidebarConfig {
  [key: string]: MenuItem[];
}

export const sidebarConfig: SidebarConfig = {
  photographer: [
    { title: "Dashboard", url: "/photographer/dashboard", icon: Calendar },
    { title: "My Bookings", url: "/photographer/bookings", icon: BookOpen },
    { title: "Past Bookings", url: "/photographer/past-bookings", icon: Clock },
    { title: "Upload Work", url: "/photographer/upload", icon: Upload },
    { title: "My Gallery", url: "/photographer/gallery", icon: Eye },
    { title: "External Links", url: "/photographer/links", icon: Link2 },
    { title: "Reviews", url: "/photographer/reviews", icon: Star },
    { title: "Remember Events", url: "/photographer/events", icon: Calendar },
    { title: "Profile", url: "/photographer/profile", icon: User },
  ],
  rental: [
    { title: "Dashboard", url: "/rental/dashboard", icon: Calendar },
    { title: "My Bookings", url: "/rental/bookings", icon: BookOpen },
    { title: "Past Bookings", url: "/rental/past-bookings", icon: Clock },
    { title: "Equipments", url: "/rental/equipments", icon: Package },
    { title: "Add Equipments", url: "/rental/add-equipments", icon: Plus },
    { title: "Profile", url: "/rental/profile", icon: User },
  ],
  trader: [
    { title: "Dashboard", url: "/trader/dashboard", icon: ShoppingCart },
    { title: "My Orders", url: "/trader/orders", icon: ShoppingCart },
    { title: "Sales Report", url: "/trader/sales-report", icon: TrendingUp },
    { title: "Products", url: "/trader/products", icon: Package },
    { title: "Out of Stock", url: "/trader/out-of-stock", icon: AlertTriangle },
    { title: "Add Product", url: "/trader/add-product", icon: Plus },
    { title: "Request Product", url: "/trader/request-product", icon: FileText },
    { title: "Profile", url: "/trader/profile", icon: Users },
  ],
};

export const getMenuItems = (role: keyof SidebarConfig): MenuItem[] => {
  return sidebarConfig[role] || [];
};