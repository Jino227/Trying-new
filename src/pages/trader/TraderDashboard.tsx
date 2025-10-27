import {
  ShoppingCart,
  Package,
  TrendingUp,
  AlertTriangle,
  Plus,
  FileText,
  Users,
  DollarSign,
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

export default function TraderDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Orders",
      value: "32",
      icon: ShoppingCart,
      color: "text-blue-600",
      trend: "+12%",
    },
    {
      title: "Revenue This Month",
      value: "₹45,8900",
      icon: DollarSign,
      color: "text-green-600",
      trend: "+8%",
    },
    {
      title: "Active Products",
      value: "156",
      icon: Package,
      color: "text-purple-600",
      trend: "+5%",
    },
    {
      title: "Out of Stock",
      value: "12",
      icon: AlertTriangle,
      color: "text-red-600",
      trend: "-3%",
    },
  ];

  const recentOrders = [
    {
      id: "#ORD-001",
      customer: "John Smith",
      product: "Canon EOS R5",
      amount: "3,899",
      status: "completed",
    },
    {
      id: "#ORD-002",
      customer: "Sarah Johnson",
      product: "Sony A7 IV",
      amount: "2,499",
      status: "processing",
    },
    {
      id: "#ORD-003",
      customer: "Mike Wilson",
      product: "Nikon Z9",
      amount: "5,499",
      status: "shipped",
    },
    {
      id: "#ORD-004",
      customer: "Emily Davis",
      product: "Fuji X-T5",
      amount: "1,699",
      status: "pending",
    },
  ];

  const topProducts = [
    { name: "Canon EOS R5", sold: 45, revenue: "175,455" },
    { name: "Sony A7 IV", sold: 38, revenue: "94,962" },
    { name: "Nikon Z9", sold: 22, revenue: "120,978" },
    { name: "Fuji X-T5", sold: 31, revenue: "52,669" },
  ];

  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Trader Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your business overview.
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
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">{stat.trend}</span> from
                    last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>
                Latest customer orders and their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.customer}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {order.product}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{order.amount}</p>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          order.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : order.status === "processing"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "shipped"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <Button
                  onClick={() => navigate("/trader/orders")}
                  variant="outline"
                  className="w-full"
                >
                  View All Orders
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle>Top Selling Products</CardTitle>
              <CardDescription>
                Best performing products this month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div
                    key={product.name}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          #{index + 1}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {product.sold} units sold
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">
                        ₹{product.revenue}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <Button
                  onClick={() => navigate("/trader/products")}
                  variant="outline"
                  className="w-full"
                >
                  View All Products
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate("/trader/add-product")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Add New Product</span>
              </CardTitle>
              <CardDescription>
                Add a new product to your inventory
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate("/trader/sales-report")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Sales Report</span>
              </CardTitle>
              <CardDescription>
                Generate detailed sales analytics
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate("/trader/out-of-stock")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Out of Stock Items</span>
              </CardTitle>
              <CardDescription>
                Manage products that need restocking
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
