// /pages/trader/Products.tsx
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  FileText,
  Package,
  Plus,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";


const initialProducts = [
  {
    id: 1,
    name: "Canon EOS R5",
    category: "Camera",
    price: 3899,
    status: "available",
    image:
      "https://www.justcanon.in/cdn/shop/products/R5_Front_BODY.jpg?v=1718109999",
  },
  {
    id: 2,
    name: "Sony A7 IV",
    category: "Camera",
    price: 2499,
    status: "out-of-stock",
    image:
      "https://gppro.in/wp-content/uploads/2024/11/SONY-ILCE-A7M4-WITH-28-70mm-KIT-GP002297-3.jpg",
  },
];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [editProduct, setEditProduct] = useState(null);
  const [open, setOpen] = useState(false);

  const handleDelete = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSave = () => {
    setProducts((prev) =>
      prev.map((p) => (p.id === editProduct.id ? editProduct : p))
    );
    setOpen(false);
  };

  const toggleStockStatus = (id: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status: p.status === "available" ? "out-of-stock" : "available",
            }
          : p
      )
    );
  };

  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" /> Product List
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex justify-between items-center border-b pb-4 pt-2"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-md overflow-hidden border">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/80";
                      }}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold">{product.name}</h4>
                    <p className="text-muted-foreground text-sm">
                      {product.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-semibold">
                    ₹{product.price}
                  </span>
                  <Badge
                    variant={
                      product.status === "available" ? "default" : "destructive"
                    }
                  >
                    {product.status}
                  </Badge>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => toggleStockStatus(product.id)}
                  >
                    {product.status === "available"
                      ? "Mark Out of Stock"
                      : "Mark Available"}
                  </Button>
                  <Dialog
                    open={open && editProduct?.id === product.id}
                    onOpenChange={setOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setEditProduct(product)}
                      >
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Product</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label>Name</Label>
                          <Input
                            className="col-span-3"
                            value={editProduct?.name || ""}
                            onChange={(e) =>
                              setEditProduct({
                                ...editProduct,
                                name: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <Label>Price</Label>
                          <Input
                            type="number"
                            className="col-span-3"
                            value={editProduct?.price || 0}
                            onChange={(e) =>
                              setEditProduct({
                                ...editProduct,
                                price: +e.target.value,
                              })
                            }
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={handleSave}>Save</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
