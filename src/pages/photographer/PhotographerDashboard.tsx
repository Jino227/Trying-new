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
} from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { getMenuItems } from "@/lib/sidebar-config";



export default function PhotographerDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Active Bookings",
      value: "12",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Completed Projects",
      value: "45",
      icon: Camera,
      color: "text-green-600",
    },
    {
      title: "Gallery Images",
      value: "128",
      icon: Eye,
      color: "text-purple-600",
    },
    {
      title: "Average Rating",
      value: "4.8",
      icon: Star,
      color: "text-yellow-600",
    },
  ];

  const recentBookings = [
    {
      id: 1,
      client: "Sarah Johnson",
      event: "Wedding Photography",
      date: "2025-08-15",
      status: "confirmed",
    },
    {
      id: 2,
      client: "Tech Corp",
      event: "Corporate Event",
      date: "2025-08-18",
      status: "pending",
    },
    {
      id: 3,
      client: "Mike & Lisa",
      event: "Engagement Shoot",
      date: "2025-08-02",
      status: "confirmed",
    },
  ];

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Photographer Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your photography
            business.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <IconComponent className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription>
              Your upcoming and recent photography sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{booking.client}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.event}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {booking.date}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button
                onClick={() => navigate("/photographer/bookings")}
                variant="outline"
                className="w-full"
              >
                View All Bookings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate("/photographer/upload")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Upload New Work</span>
              </CardTitle>
              <CardDescription>
                Add your latest photography work to your gallery
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate("/photographer/events")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Remember Events</span>
              </CardTitle>
              <CardDescription>
                Log important events and client details
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate("/photographer/reviews")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-5 w-5" />
                <span>Client Reviews</span>
              </CardTitle>
              <CardDescription>
                See what your clients are saying about your work
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
