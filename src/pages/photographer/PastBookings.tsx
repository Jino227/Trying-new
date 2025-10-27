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
import {
  Calendar,
  Clock,
  MapPin,
  Star,
  Download,
  Eye,
  FileDown,
} from "lucide-react";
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



const mockPastBookings = [
  {
    id: 1,
    clientName: "Gokul & Priya",
    eventType: "Wedding Photography",
    date: "2025-07-15",
    time: "9:00 AM - 10:00 PM",
    location: "Kazhakuttam, Trivandrum",
    status: "completed",
    amount: "₹90,000",
    rating: 5,
    review: "Absolutely amazing work! The photos exceeded our expectations.",
    deliveryStatus: "delivered",
    photosCount: 487,
  },
  {
    id: 2,
    clientName: "ABC Corporation",
    eventType: "Corporate Headshots",
    date: "2025-07-10",
    time: "9:00 AM - 3:00 PM",
    location: "ABC Corp Headquarters",
    status: "completed",
    amount: "₹18,000",
    rating: 5,
    review: "Professional service, great quality headshots for our team.",
    deliveryStatus: "delivered",
    photosCount: 156,
  },
  {
    id: 3,
    clientName: "Tom & Sarah Wilson",
    eventType: "Engagement Session",
    date: "2025-07-08",
    time: "5:00 PM - 7:00 PM",
    location: "Kollam",
    status: "completed",
    amount: "₹9,000",
    rating: 4,
    review: "Beautiful sunset shots, very happy with the results!",
    deliveryStatus: "delivered",
    photosCount: 89,
  },
  {
    id: 4,
    clientName: "Maliakal Family",
    eventType: "Family Portrait",
    date: "2025-07-05",
    time: "10:00 AM - 12:00 PM",
    location: "Kottayam",
    status: "completed",
    amount: "₹1000",
    rating: 5,
    review:
      "Captured our family perfectly. The kids were comfortable throughout.",
    deliveryStatus: "delivered",
    photosCount: 67,
  },
  {
    id: 5,
    clientName: "Krishnapriya",
    eventType: "Maternity Shoot",
    date: "2024-07-03",
    time: "3:00 PM - 5:00 PM",
    location: "Garden Studio",
    status: "completed",
    amount: "₹750",
    rating: 5,
    review: "Such a beautiful experience! The photos are treasured memories.",
    deliveryStatus: "delivered",
    photosCount: 78,
  },
  {
    id: 6,
    clientName: "Tech Startup Inc",
    eventType: "Product Launch Event",
    date: "2023-07-28",
    time: "6:00 PM - 10:00 PM",
    location: "Innovation Hub, Downtown",
    status: "completed",
    amount: "₹14,000",
    rating: 4,
    review: "Great coverage of our event, captured all the key moments.",
    deliveryStatus: "delivered",
    photosCount: 234,
  },
];

export default function PastBookings() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBookings = mockPastBookings.slice(startIndex, endIndex);
  const totalPages = Math.ceil(mockPastBookings.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  const handleExportBookings = () => {
    // Convert bookings to CSV
    const headers = [
      "Client Name",
      "Event Type",
      "Date",
      "Time",
      "Location",
      "Amount",
      "Rating",
      "Review",
      "Photos Count",
    ];

    const csvContent = [
      headers.join(","),
      ...mockPastBookings.map((booking) =>
        [
          `"${booking.clientName}"`,
          `"${booking.eventType}"`,
          `"${booking.date}"`,
          `"${booking.time}"`,
          `"${booking.location}"`,
          `"${booking.amount}"`,
          `"${booking.rating}"`,
          `"${booking.review}"`,
          `"${booking.photosCount}"`,
        ].join(",")
      ),
    ].join("\n");

    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `past-bookings-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout menuItems={getMenuItems("photographer")} userRole="photographer">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Past Bookings
            </h1>
            <p className="text-muted-foreground">
              View completed photography sessions and client feedback
            </p>
          </div>
          <Button onClick={handleExportBookings} className="gap-2">
            <FileDown className="h-4 w-4" />
            Export Data
          </Button>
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
                  <div className="text-right">
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </Badge>
                    <div className="mt-2 text-green-600 font-semibold">
                      {booking.amount}
                    </div>
                  </div>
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
                    <div className="text-sm">
                      <span className="font-medium">Photos delivered: </span>
                      <span>{booking.photosCount} images</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium">
                        Client Rating:
                      </span>
                      <div className="flex items-center space-x-1 mt-1">
                        {renderStars(booking.rating)}
                        <span className="text-sm text-muted-foreground ml-2">
                          ({booking.rating}/5)
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium">Review:</span>
                      <p className="text-sm text-muted-foreground mt-1 italic">
                        "{booking.review}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <div className="text-sm">
                      <Badge
                        variant="outline"
                        className="bg-blue-50 text-blue-700 border-blue-200"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        {booking.deliveryStatus === "delivered"
                          ? "Photos Delivered"
                          : "Pending Delivery"}
                      </Badge>
                    </div>

                    <div className="space-x-2">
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
                              <h4 className="font-medium mb-2">
                                Session Details:
                              </h4>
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
                                  <span className="font-medium">Amount:</span>{" "}
                                  {booking.amount}
                                </p>
                                <p>
                                  <span className="font-medium">
                                    Photos delivered:
                                  </span>{" "}
                                  {booking.photosCount} images
                                </p>
                              </div>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">
                                Client Feedback:
                              </h4>
                              <div className="flex items-center space-x-1 mb-2">
                                {renderStars(booking.rating)}
                                <span className="text-sm text-muted-foreground ml-2">
                                  ({booking.rating}/5 stars)
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground italic">
                                "{booking.review}"
                              </p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button size="sm" variant="outline">
                        Download Invoice
                      </Button>
                      {/* <Button size="sm">Contact Client</Button> */}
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
