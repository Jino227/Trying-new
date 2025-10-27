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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Search,
  Filter,
  Eye,
  Package,
  DollarSign,
  User,
  Phone,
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

const mockOrders = [
  {
    id: "ORD-001",
    customer: "Gokul Krishna",
    email: "gokul.krishna@email.com",
    phone: "+91 9373828322",
    product: "Canon EOS R5 Mirrorless Camera",
    quantity: 1,
    amount: 3899,
    date: "2025-07-15",
    status: "completed",
    shippingAddress: "Pattom, Trivandrum",
    paymentMethod: "Credit Card",
    trackingNumber: "TRK123456789",
  },
  {
    id: "ORD-002",
    customer: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+91 9738283222",
    product: "Sony A7 IV Full Frame Camera",
    quantity: 1,
    amount: 2499,
    date: "2025-07-14",
    status: "processing",
    shippingAddress: "Menamkulam,Trivandrum",
    paymentMethod: "PayPal",
    trackingNumber: "",
  },
  {
    id: "ORD-003",
    customer: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91 9635288292",
    product: "Nikon Z9 Professional Camera",
    quantity: 1,
    amount: 5499,
    date: "2025-07-13",
    status: "shipped",
    shippingAddress: "Kollam",
    paymentMethod: "Credit Card",
    trackingNumber: "TRK987654321",
  },
  {
    id: "ORD-004",
    customer: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "+91 9537388273",
    product: "Fujifilm X-T5 Mirrorless Camera",
    quantity: 2,
    amount: 3398,
    date: "2025-07-12",
    status: "pending",
    shippingAddress: "Allapuzha",
    paymentMethod: "Bank Transfer",
    trackingNumber: "",
  },
  {
    id: "ORD-005",
    customer: "Anandhu J",
    email: "anandhu.j@email.com",
    phone: "+91 7265262622",
    product: "Olympus OM-1 Camera Body",
    quantity: 1,
    amount: 2199,
    date: "2025-07-11",
    status: "completed",
    shippingAddress: "Pathanamthitta",
    paymentMethod: "Credit Card",
    trackingNumber: "TRK456789123",
  },
  {
    id: "ORD-006",
    customer: "Lisa Rodriguez",
    email: "lisa.r@email.com",
    phone: "+1 (555) 789-0123",
    product: "Panasonic Lumix GH6 Camera",
    quantity: 1,
    amount: 2197,
    date: "2024-02-10",
    status: "shipped",
    shippingAddress: "987 Cedar St, Denver, CO 80201",
    paymentMethod: "Credit Card",
    trackingNumber: "TRK789123456",
  },
];

export default function MyOrders() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const itemsPerPage = 5;

  // Filter orders based on search and status
  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Orders</h1>
            <p className="text-muted-foreground">
              Manage and track all your customer orders
            </p>
          </div>
          <div>
            <Button className="gap-2">
              <FileDown className="h-4 w-4" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by order ID, customer, or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results Summary */}
        <div className="text-sm text-muted-foreground">
          Showing {filteredOrders.length} of {mockOrders.length} orders
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {currentOrders.map((order) => (
            <Card key={order.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{order.id}</CardTitle>
                    <CardDescription className="text-lg">
                      {order.customer} • {order.date}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(order.status)}>
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span>{order.product}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="font-medium">Quantity:</span>
                      <span>{order.quantity}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold text-green-600">
                        ₹{order.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{order.email}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{order.phone}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Payment: </span>
                      <span>{order.paymentMethod}</span>
                    </div>
                    {order.trackingNumber && (
                      <div className="text-sm">
                        <span className="font-medium">Tracking: </span>
                        <span className="text-blue-600">
                          {order.trackingNumber}
                        </span>
                      </div>
                    )}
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
                          <DialogTitle>Order {order.id}</DialogTitle>
                          <DialogDescription>
                            {order.customer}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2">
                              Product Details:
                            </h4>
                            <div className="space-y-1 text-sm">
                              <p>
                                <span className="font-medium">Product:</span>{" "}
                                {order.product}
                              </p>
                              <p>
                                <span className="font-medium">Quantity:</span>{" "}
                                {order.quantity}
                              </p>
                              <p>
                                <span className="font-medium">Amount:</span> ₹
                                {order.amount.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">
                              Customer Information:
                            </h4>
                            <div className="space-y-1 text-sm">
                              <p>
                                <span className="font-medium">Name:</span>{" "}
                                {order.customer}
                              </p>
                              <p>
                                <span className="font-medium">Email:</span>{" "}
                                {order.email}
                              </p>
                              <p>
                                <span className="font-medium">Phone:</span>{" "}
                                {order.phone}
                              </p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">
                              Shipping Details:
                            </h4>
                            <div className="space-y-1 text-sm">
                              <p>
                                <span className="font-medium">Address:</span>{" "}
                                {order.shippingAddress}
                              </p>
                              <p>
                                <span className="font-medium">
                                  Payment Method:
                                </span>{" "}
                                {order.paymentMethod}
                              </p>
                              {order.trackingNumber && (
                                <p>
                                  <span className="font-medium">Tracking:</span>{" "}
                                  {order.trackingNumber}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <div className="space-x-2">
                      <Button size="sm" variant="outline">
                        Print Invoice
                      </Button>
                      {/* <Button size="sm" variant="outline">
                        Contact Customer
                      </Button> */}
                      {order.status === "pending" && (
                        <Button size="sm">Mark Processing</Button>
                      )}
                      {order.status === "processing" && (
                        <Button size="sm">Mark Shipped</Button>
                      )}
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
