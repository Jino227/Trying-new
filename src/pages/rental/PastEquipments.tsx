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
  CheckCircle,
  XCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  User,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { getMenuItems } from "@/lib/sidebar-config";

const pastOrders = [
  {
    id: "ORD-2023-1001",
    productName: "Canon EOS R5",
    bookingDate: "2025-07-15",
    returnDate: "2025-07-18",
    status: "completed",
    totalAmount: "₹4500.00",
    customer: "Alex Johnson",
    items: [
      { name: "Canon EOS R5 Body", quantity: 1, price: "₹3500.00" },
      { name: "24-70mm f/2.8 Lens", quantity: 1, price: "₹1000.00" },
    ],
  },
  {
    id: "ORD-2023-1002",
    productName: "Sony A7 IV",
    bookingDate: "2023-07-10",
    returnDate: "2023-07-14",
    status: "completed",
    totalAmount: "₹3800.00",
    customer: "Sarah Williams",
    items: [
      { name: "Sony A7 IV Body", quantity: 1, price: "₹3000.00" },
      { name: "50mm f/1.8 Lens", quantity: 1, price: "₹800.00" },
    ],
  },
  {
    id: "ORD-2023-1003",
    productName: "DJI Mavic 3 Pro",
    bookingDate: "2025-07-05",
    returnDate: "2025-07-09",
    status: "completed",
    totalAmount: "₹11000.00",
    customer: "Rahul S",
    items: [
      { name: "DJI Mavic 3 Pro", quantity: 1, price: "₹6000.00" },
      { name: "Extra Battery", quantity: 2, price: "₹5000.00" },
    ],
  },
  {
    id: "ORD-2023-1004",
    productName: "Sony FX3 Cinema Camera",
    bookingDate: "2025-06-28",
    returnDate: "2025-06-30",
    status: "completed",
    totalAmount: "₹7200.00",
    customer: "Kishore J",
    items: [
      { name: "Sony FX3 Body", quantity: 1, price: "₹6000.00" },
      { name: "24-105mm f/4 Lens", quantity: 1, price: "₹1200.00" },
    ],
  },
  {
    id: "ORD-2023-1005",
    productName: "Blackmagic Pocket 6K",
    bookingDate: "2025-06-25",
    returnDate: "2025-06-27",
    status: "completed",
    totalAmount: "₹4800.00",
    customer: "Ananadhu J",
    items: [
      { name: "Blackmagic Pocket 6K", quantity: 1, price: "₹4000.00" },
      { name: "SSD 1TB", quantity: 1, price: "₹800.00" },
    ],
  },
];

const statusColors = {
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  returned: "bg-blue-100 text-blue-800",
};

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

export default function PastEquipments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const filteredOrders = pastOrders.filter(
    (order) =>
      order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <DashboardLayout userRole="rental" menuItems={getMenuItems("rental")}>
      <div className="container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Past Equipment Rentals</h1>
            <p className="text-muted-foreground">
              View and manage your previous rental orders
            </p>
          </div>
          <div className="relative mt-4 md:mt-0 md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search orders..."
              className="pl-8 w-full"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="space-y-4">
          {paginatedOrders.length > 0 ? (
            paginatedOrders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader className="bg-muted/50 p-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium">Order #{order.id}</h3>
                        <Badge
                          variant="outline"
                          className={
                            statusColors[
                              order.status as keyof typeof statusColors
                            ]
                          }
                        >
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(order.bookingDate)} -{" "}
                        {formatDate(order.returnDate)}
                      </p>
                    </div>
                    <div className="mt-2 md:mt-0 text-right">
                      <p className="text-sm text-muted-foreground">Customer</p>
                      <p className="font-medium">{order.customer}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="font-medium mb-2">Rented Equipment</h4>
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex justify-between text-sm"
                            >
                              <span className="text-muted-foreground">
                                {item.quantity} × {item.name}
                              </span>
                              <span>{item.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Booking Date
                          </span>
                          <span>{formatDate(order.bookingDate)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Return Date
                          </span>
                          <span>{formatDate(order.returnDate)}</span>
                        </div>
                        <div className="flex justify-between text-base font-medium pt-2 border-t">
                          <span>Total</span>
                          <span>{order.totalAmount}</span>
                        </div>
                      </div>
                    </div>
                    {/* <div className="flex justify-end">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div> */}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <Package className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">No past orders found</h3>
              <p className="mt-1 text-muted-foreground">
                {searchTerm
                  ? "Try a different search term"
                  : "You have no past rental orders"}
              </p>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-end space-x-2 py-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous</span>
            </Button>
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5 || currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="h-8 w-8 p-0"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next</span>
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
