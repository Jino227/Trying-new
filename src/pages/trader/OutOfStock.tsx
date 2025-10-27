import React from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
  FileText,
  Plus,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { getMenuItems } from "@/lib/sidebar-config";





// Sample out of stock products data
const outOfStockProducts = [
  {
    id: 1,
    name: "Sony A7 IV",
    category: "Mirrorless Camera",
    price: 2499,
    image:
      "https://shopatsc.com/cdn/shop/products/A7RIV_FE24F14GM_right-Large.jpg?v=1647958268",
    description:
      "Full-frame mirrorless camera with 33MP sensor and 4K 60p video",
  },
  {
    id: 2,
    name: "Canon RF 70-200mm f/2.8",
    category: "Telephoto Lens",
    price: 2599,
    image:
      "https://m.media-amazon.com/images/I/31GLZQp+eTL._QL92_SH45_SS200_.jpg",
    description: "Professional L-series telephoto zoom lens for Canon RF mount",
  },
  {
    id: 3,
    name: "DJI Mavic 3 Pro",
    category: "Drone",
    price: 2199,
    image:
      "https://m.media-amazon.com/images/I/518pbZ1jcOL._UF1000,1000_QL80_.jpg",
    description: "Professional drone with Hasselblad camera and 5.1K video",
  },
];

export default function OutOfStock() {
  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-yellow-500" />
              <CardTitle>Out of Stock Products</CardTitle>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search out of stock items..."
                className="pl-8"
              />
            </div>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {outOfStockProducts.map((product) => (
              <div
                key={product.id}
                className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-30 object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {product.category}
                      </p>
                    </div>
                    <Badge variant="destructive" className="whitespace-nowrap">
                      Out of Stock
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-semibold">
                      ₹{product.price}
                    </span>
                    <Button variant="outline" size="sm" disabled>
                      Restock Request
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
