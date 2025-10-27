import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Phone, Mail, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { getMenuItems } from "@/lib/sidebar-config";

const mockBookings = [
  {
    id: 1,
    clientName: "Sarah & Michael Johnson",
    eventType: "Wedding Photography",
    date: "2025-02-15",
    time: "10:00 AM - 8:00 PM",
    location: "Grand Ballroom, Downtown Hotel",
    status: "confirmed",
    phone: "+91 9272727255",
    email: "sarah.johnson@email.com",
    package: "Premium Wedding Package",
    amount: "₹2,50,000",
    notes: "Outdoor ceremony, indoor reception. Client prefers candid shots.",
  },
  {
    id: 2,
    clientName: "Tech Innovations Corp",
    eventType: "Corporate Event",
    date: "2024-02-18",
    time: "2:00 PM - 6:00 PM",
    location: "Convention Centre, Greenfield Stadium, Trivandrum",
    status: "confirmed",
    phone: "+91 72262822923",
    email: "events@techinnovations.com",
    package: "Corporate Event Package",
    amount: "₹12,000",
    notes: "Product launch event, need professional headshots of executives.",
  },
  {
    id: 3,
    clientName: "Emma & David",
    eventType: "Engagement Shoot",
    date: "2024-02-20",
    time: "6:00 PM - 8:00 PM",
    location: "Fathima Matha Church, Menamkulam, Trivandrum",
    status: "confirmed",
    phone: "+91 9372627223",
    email: "emma.david@email.com",
    package: "Engagement Package",
    amount: "₹50,000",
    notes: "Golden hour shoot, prefer romantic and natural poses.",
  },
  {
    id: 4,
    clientName: "Rahul S",
    eventType: "Portrait Session",
    date: "2024-02-22",
    time: "11:00 AM - 1:00 PM",
    location: "Studio Downtown",
    status: "confirmed",
    phone: "+91 7363728292",
    email: "rahul.s@email.com",
    package: "Professional Portrait Package",
    amount: "₹2000",
    notes: "Business headshots for LinkedIn and company website.",
  },
  {
    id: 5,
    clientName: "Konnatttu Family",
    eventType: "Family Photography",
    date: "2025-08-04",
    time: "10:00 AM - 12:00 PM",
    location: "Riverside Park",
    status: "confirmed",
    phone: "+1 (555) 654-3210",
    email: "konnatttu.family@email.com",
    package: "Family Session Package",
    amount: "₹800",
    notes:
      "Family of 5, including elderly grandparents. Prefer outdoor setting.",
  },
];

export default function MyBookings() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBookings = mockBookings.slice(startIndex, endIndex);
  const totalPages = Math.ceil(mockBookings.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
          <p className="text-muted-foreground">
            Manage your upcoming photography sessions and client bookings
          </p>
        </div>

        <div className="grid gap-6">
          {currentBookings.map((booking) => (
            <Card
              key={booking.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">
                      {booking.clientName}
                    </CardTitle>
                    <CardDescription className="text-lg font-medium text-primary">
                      {booking.eventType}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(booking.status)}>
                    {booking.status.charAt(0).toUpperCase() +
                      booking.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{booking.location}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{booking.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{booking.email}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Package: </span>
                      <span>{booking.package}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Amount: </span>
                      <span className="text-green-600 font-semibold">
                        {booking.amount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>{booking.clientName}</DialogTitle>
                          <DialogDescription>
                            {booking.eventType}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">Special Notes:</h4>
                            <p className="text-sm text-muted-foreground">
                              {booking.notes}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">
                              Contact Information:
                            </h4>
                            <div className="space-y-1 text-sm">
                              <p>
                                <span className="font-medium">Phone:</span>{" "}
                                {booking.phone}
                              </p>
                              <p>
                                <span className="font-medium">Email:</span>{" "}
                                {booking.email}
                              </p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">Event Details:</h4>
                            <div className="space-y-1 text-sm">
                              <p>
                                <span className="font-medium">Date:</span>{" "}
                                {booking.date}
                              </p>
                              <p>
                                <span className="font-medium">Time:</span>{" "}
                                {booking.time}
                              </p>
                              <p>
                                <span className="font-medium">Location:</span>{" "}
                                {booking.location}
                              </p>
                              <p>
                                <span className="font-medium">Package:</span>{" "}
                                {booking.package}
                              </p>
                              <p>
                                <span className="font-medium">Amount:</span>{" "}
                                {booking.amount}
                              </p>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <div className="space-x-2">
                      {/* <Button size="sm" variant="outline">
                        Contact Client
                      </Button> */}
                      <Button size="sm">Mark Complete</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={
                    currentPage === 1
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>

              {[...Array(totalPages)].map((_, i) => (
                <PaginationItem key={i + 1}>
                  <PaginationLink
                    onClick={() => setCurrentPage(i + 1)}
                    isActive={currentPage === i + 1}
                    className="cursor-pointer"
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </DashboardLayout>
  );
}
