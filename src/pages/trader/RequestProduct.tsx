// /pages/trader/RequestProduct.tsx
import React from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertTriangle, FileText, Package, Plus, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";

export default function RequestProduct() {
  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <Card className="max-w-xl mx-auto mt-6">
        <CardHeader>
          <CardTitle>Request New Product</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input placeholder="Enter product name" />
          </div>
          <div>
            <Label>Category</Label>
            <Input placeholder="e.g. Lens, Camera, Tripod" />
          </div>
          <div>
            <Label>Description</Label>
            <Input placeholder="Brief description of the product" />
          </div>
          <Button className="mt-4">Submit Request</Button>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}