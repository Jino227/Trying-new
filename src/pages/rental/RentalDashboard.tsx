import React from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Camera,
  Star,
  Upload,
  Link2,
  User,
  Clock,
  Eye,
  BookOpen,
  Package,
  Plus,
  Bookmark,
  CalendarCheck,
  PackageCheck,
} from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";


const stats = {
  equipmentCount: 12,
  activeBookings: 3,
  pastBookings: 8,
  topRentedItem: {
    name: "Canon EOS R5",
    count: 24,
  },
};

const DashboardCard = ({
  title,
  value,
  subValue,
  icon: Icon,
  color = "bg-blue-100 text-blue-600",
}: {
  title: string;
  value: string | number;
  subValue?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color?: string;
}) => (
  <Card className="flex-1">
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>
          <h3 className="text-lg font-bold mt-1">{value}</h3>
          {subValue && <p className="text-xs text-gray-500 mt-1">{subValue}</p>}
        </div>
        <div className={`p-2 rounded-full ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </CardContent>
  </Card>
);

const ActionCard = ({
  title,
  description,
  icon: Icon,
  onClick,
  buttonText = "View",
}) => (
  <Card className="h-full">
    <CardContent className="p-4 h-full flex flex-col">
      <div className="flex items-center mb-3">
        <div className="p-2 rounded-full bg-blue-100 text-blue-600 mr-3">
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-gray-600 mb-3 flex-grow">{description}</p>
      <Button
        variant="outline"
        size="sm"
        onClick={onClick}
        className="mt-auto w-full text-xs h-7"
      >
        {buttonText}
      </Button>
    </CardContent>
  </Card>
);

export default function RentalDashboard() {
  const navigate = useNavigate();

  return (
    <DashboardLayout userRole="rental" menuItems={getMenuItems("rental")}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Overview</h1>
          <p className="text-gray-600">
            Welcome back! Here's what's happening with your rentals.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <DashboardCard
            title="Total Equipment"
            value={stats.equipmentCount}
            icon={Package}
            color="bg-green-100 text-green-600"
          />
          <DashboardCard
            title="Active Bookings"
            value={stats.activeBookings}
            icon={BookOpen}
            color="bg-blue-100 text-blue-600"
          />
          <DashboardCard
            title="Past Bookings"
            value={stats.pastBookings}
            icon={CalendarCheck}
            color="bg-purple-100 text-purple-600"
          />
          <DashboardCard
            title="Top Rented Item"
            value={stats.topRentedItem.name}
            subValue={`${stats.topRentedItem.count} rentals`}
            icon={Star}
            color="bg-amber-100 text-amber-600"
          />
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <ActionCard
            title="My Bookings"
            description="View and manage your current equipment bookings"
            icon={BookOpen}
            onClick={() => navigate("/rental/bookings")}
          />
          <ActionCard
            title="Past Bookings"
            description="Check your rental history and past transactions"
            icon={Clock}
            onClick={() => navigate("/rental/past-bookings")}
          />
          <ActionCard
            title="View Equipment"
            description="Browse available equipment for rent"
            icon={Package}
            onClick={() => navigate("/rental/equipments")}
          />
          <ActionCard
            title="Add Equipment"
            description="List new equipment for rental"
            icon={Plus}
            buttonText="Add Now"
            onClick={() => navigate("/rental/add-equipments")}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
