/* eslint-disable @typescript-eslint/no-explicit-any */
// /pages/trader/AddProduct.tsx
import React from "react";
import { useForm } from "react-hook-form";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { AlertTriangle, FileText, Package, Plus, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";


export default function AddProduct() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data: any) => {
    console.log("Submitted product:", data);
    reset();
  };

  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Add New Product</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Product Name</Label>
                <Input {...register("name")} />
              </div>
              <div>
                <Label>Select Product</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="canon">Canon EOS R5</SelectItem>
                    <SelectItem value="sony">Sony A7</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Category</Label>
                <Input {...register("category")} />
              </div>
              <div>
                <Label>Price</Label>
                <Input type="number" {...register("price")} />
              </div>
              <div>
                <Label>MRP</Label>
                <Input type="number" {...register("mrp")} />
              </div>
              <div>
                <Label>Tax (%)</Label>
                <Input type="number" {...register("tax")} />
              </div>
              <div>
                <Label>Commission (%)</Label>
                <Input type="number" {...register("commission")} />
              </div>
              <div>
                <Label>YouTube Link</Label>
                <Input {...register("youtube")} />
              </div>
              <div className="md:col-span-2">
                <Label>Description</Label>
                <Textarea {...register("description")} />
              </div>
            </div>
            <Button type="submit">Add Product</Button>
          </CardContent>
        </Card>
      </form>
    </DashboardLayout>
  );
}
