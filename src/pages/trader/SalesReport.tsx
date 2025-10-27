// /pages/trader/SalesReport.tsx
import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CalendarDays, Calendar, Package, Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getMenuItems } from "@/lib/sidebar-config";

interface SaleItem {
  id: string;
  date: string;
  items: number;
  productPrice: number;
  discount: number;
  subTotal: number;
  sgst: number;
  totalTax: number;
  grandTotal: number;
  status: string;
}

export default function SalesReport() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [salesData, setSalesData] = useState<SaleItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock function to simulate API call
  const fetchSalesData = async (startDate: string, endDate: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock data - replace this with actual API call
    const mockData: SaleItem[] = [
      {
        id: "SR001",
        date: "2025-07-01",
        items: 3,
        productPrice: 6000,
        discount: 500,
        subTotal: 4500,
        sgst: 405,
        totalTax: 810,
        grandTotal: 5310,
        status: "Completed",
      },
      {
        id: "SR001",
        date: "2025-07-08",
        items: 5,
        productPrice: 5000,
        discount: 500,
        subTotal: 5500,
        sgst: 505,
        totalTax: 310,
        grandTotal: 5310,
        status: "Completed",
      },
      {
        id: "SR001",
        date: "2025-07-22",
        items: 2,
        productPrice: 2000,
        discount: 200,
        subTotal: 2500,
        sgst: 205,
        totalTax: 210,
        grandTotal: 2310,
        status: "Completed",
      },
      // Add more mock data as needed
    ];

    // Filter by date range
    const filtered = mockData.filter((sale) => {
      if (startDate && sale.date < startDate) return false;
      if (endDate && sale.date > endDate) return false;
      return true;
    });

    setSalesData(filtered);
    setIsLoading(false);
  };

  const handleSearch = () => {
    if (from || to) {
      fetchSalesData(from, to);
    } else {
      // If no dates are selected, clear the data
      setSalesData([]);
    }
  };

  const handleClear = () => {
    setFrom("");
    setTo("");
    setSalesData([]);
  };

  return (
    <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5" /> Sales Report
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="grid gap-2">
                <label className="text-sm font-medium">From Date</label>
                <Input
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="max-w-[200px]"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">To Date</label>
                <Input
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="max-w-[200px]"
                />
              </div>
              <Button onClick={handleSearch} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  "Search"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={handleClear}
                disabled={isLoading}
              >
                Clear
              </Button>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Date</TableHead>
                    <TableHead className="text-right">No. of Items</TableHead>
                    <TableHead className="text-right">Product Price</TableHead>
                    <TableHead className="text-right">Discount</TableHead>
                    <TableHead className="text-right">Sub Total</TableHead>
                    <TableHead className="text-right">SGST</TableHead>
                    <TableHead className="text-right">Total Tax</TableHead>
                    <TableHead className="text-right">Grand Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={9} className="h-24 text-center">
                        <div className="flex items-center justify-center">
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Loading data...
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : salesData.length > 0 ? (
                    salesData.map((sale) => (
                      <TableRow key={sale.id}>
                        <TableCell>{sale.date}</TableCell>
                        <TableCell className="text-right">
                          {sale.items}
                        </TableCell>
                        <TableCell className="text-right">
                          ₹{sale.productPrice.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          ₹{sale.discount.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          ₹{sale.subTotal.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          ₹{sale.sgst.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          ₹{sale.totalTax.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          ₹{sale.grandTotal.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              sale.status === "Completed"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {sale.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={9}
                        className="h-24 text-center text-muted-foreground"
                      >
                        {from || to
                          ? "No sales found for the selected date range"
                          : "Select date range to view sales data"}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
