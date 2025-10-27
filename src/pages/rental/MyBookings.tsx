import React, { useState } from "react";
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
  Package,
  Phone,
  Mail,
  Eye,
  MapPin,
  BookOpen,
  Plus,
  User,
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



const mockBookings = [
  {
    id: 1,
    clientName: "Christo Shaji",
    equipment: "Canon EOS R5 Camera Kit",
    bookingDate: "2025-07-15",
    returnDate: "2025-07-17",
    status: "active",
    phone: "+91 9383638833",
    email: "christo.shaji@email.com",
    bookingId: "RNT-2024-0015",
    amount: "₹6000",
    deposit: "₹12000",
    notes: "Handle with care. Includes 24-70mm lens and accessories.",
    location: "Trivandrum,Kulatoor",
    image:
      "https://www.justcanon.in/cdn/shop/products/R5_Front_BODY.jpg?v=1718109999",
  },
  {
    id: 2,
    clientName: "Sarah Johnson",
    equipment: "DJI Mavic 3 Pro Drone",
    bookingDate: "2025-07-18",
    returnDate: "2025-07-20",
    status: "upcoming",
    phone: "+91763553553",
    email: "sarah.j@email.com",
    bookingId: "RNT-2024-0016",
    amount: "₹4000",
    deposit: "₹8000",
    notes:
      "Includes 3 batteries and carrying case. Weather conditions will be checked before delivery.",
    location: "Menamkulam, Trivandrum",
    image: "https://www.xboom.in/wp-content/uploads/2023/06/3-22.png",
  },
  {
    id: 3,
    clientName: "Rahul S",
    equipment: "Sony FX3 Cinema Camera",
    bookingDate: "2024-02-22",
    returnDate: "2024-02-25",
    status: "upcoming",
    phone: "+1 (555) 456-7890",
    email: "rahul.s@email.com",
    bookingId: "RNT-2024-0017",
    amount: "₹7500",
    deposit: "₹1500",
    notes:
      "Includes 24-105mm lens. Will need to sign additional insurance form.",
    location: "Vizhijnam, Trivandrum",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbUdT8gslYG24h4zz5agLNaaYeE9BBK12dew&s",
  },
];

export default function MyBookings() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBookings = mockBookings.slice(startIndex, endIndex);
  const totalPages = Math.ceil(mockBookings.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "upcoming":
        return "bg-green-100 text-green-800 border-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "completed":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <DashboardLayout userRole="rental" menuItems={getMenuItems("rental")}>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            My Equipment Bookings
          </h1>
          <p className="text-muted-foreground">
            Manage your equipment rentals and client bookings
          </p>
        </div>

        <div className="space-y-4">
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
                      {booking.equipment}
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
                      <span>
                        <span className="font-medium">Booking:</span>{" "}
                        {formatDate(booking.bookingDate)} -{" "}
                        {formatDate(booking.returnDate)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span>
                        <span className="font-medium">Booking ID:</span>{" "}
                        {booking.bookingId}
                      </span>
                    </div>
                    {booking.image && (
                      <div className="space-y-2">
                        <h4 className="font-medium">Equipment Image</h4>
                        <div className="relative h-48 w-full overflow-hidden rounded-md border bg-muted/50">
                          <img
                            src={booking.image}
                            alt={booking.equipment}
                            className="h-full w-full object-contain p-2"
                          />
                        </div>
                      </div>
                    )}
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
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="font-medium">Amount:</span>
                      <span className="text-green-600 font-semibold">
                        {booking.amount}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        (Deposit: {booking.deposit})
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
                            {booking.equipment}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <h4 className="font-medium">Booking Details</h4>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="space-y-1">
                                <p className="text-muted-foreground">
                                  Booking ID
                                </p>
                                <p>{booking.bookingId}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-muted-foreground">Status</p>
                                <Badge
                                  className={getStatusColor(booking.status)}
                                >
                                  {booking.status}
                                </Badge>
                              </div>
                              <div className="space-y-1">
                                <p className="text-muted-foreground">From</p>
                                <p>{formatDate(booking.bookingDate)}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-muted-foreground">To</p>
                                <p>{formatDate(booking.returnDate)}</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium">Payment</h4>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="space-y-1">
                                <p className="text-muted-foreground">
                                  Rental Fee
                                </p>
                                <p>{booking.amount}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-muted-foreground">
                                  Security Deposit
                                </p>
                                <p>{booking.deposit}</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium">Notes</h4>
                            <p className="text-sm text-muted-foreground">
                              {booking.notes}
                            </p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <div className="flex space-x-2">
                      {/* <Button variant="outline" size="sm">
                        Message
                      </Button> */}
                      <Button size="sm">Update Status</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center pt-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) setCurrentPage(currentPage - 1);
                    }}
                    className={
                      currentPage === 1 ? "pointer-events-none opacity-50" : ""
                    }
                  />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(page);
                        }}
                        isActive={page === currentPage}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages)
                        setCurrentPage(currentPage + 1);
                    }}
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
