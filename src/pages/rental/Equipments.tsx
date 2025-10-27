import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Calendar,
  Clock,
  Eye,
  BookOpen,
  Package,
  Plus,
  User,
  Edit,
  Trash2,
  Search,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  MoreVertical,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { EquipmentModal } from "@/components/rental/EquipmentModal";
import { getMenuItems } from "@/lib/sidebar-config";

// Equipment type definition
interface Equipment {
  id: string;
  name: string;
  description: string;
  specifications: string;
  stock: number;
  price: number;
  rentType: "hourly" | "daily" | "weekly" | "monthly";
  status: "available" | "low-stock" | "out-of-stock";
  image?: string;
  createdAt: string;
  updatedAt: string;
}


export default function Equipments() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Equipment;
    direction: "asc" | "desc";
  } | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(
    null
  );
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock data - replace with API call
  const [equipments, setEquipments] = useState<Equipment[]>([
    {
      id: "1",
      name: "Canon EOS R5",
      description: "Professional mirrorless camera with 45MP full-frame sensor",
      specifications: "45MP, 8K Video, 20fps, 5GHz Wi-Fi",
      stock: 5,
      price: 5000,
      rentType: "weekly",
      status: "available",
      image:
        "https://www.justcanon.in/cdn/shop/products/R5_Front_BODY.jpg?v=1718109999",
      createdAt: "2025-01-15",
      updatedAt: "2025-06-20",
    },
    {
      id: "2",
      name: "Sony 24-70mm f/2.8 GM II",
      description: "Professional standard zoom lens for Sony E-mount",
      specifications: "24-70mm, f/2.8, 82mm filter, 695g",
      stock: 3,
      price: 1200,
      rentType: "daily",
      status: "low-stock",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT91aFgzwnfBrfxS3NYd3W-BWRQdmYpC64fww&s",
      createdAt: "2023-02-10",
      updatedAt: "2025-07-15",
    },
    {
      id: "3",
      name: "DJI Mavic 3 Pro",
      description: "Professional drone with Hasselblad camera",
      specifications: "4/3 CMOS, 5.1K, 46min flight time",
      stock: 0,
      price: 3000,
      rentType: "daily",
      status: "out-of-stock",
      image: "https://www.xboom.in/wp-content/uploads/2023/06/3-22.png",
      createdAt: "2023-03-05",
      updatedAt: "2025-07-25",
    },
  ]);

  // Handle view equipment details
  const handleViewDetails = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
    setModalMode("view");
    setIsModalOpen(true);
  };

  // Handle edit equipment
  const handleEdit = (equipment: Equipment) => {
    setSelectedEquipment(JSON.parse(JSON.stringify(equipment)));
    setModalMode("edit");
    setIsModalOpen(true);
  };

  // Handle save equipment
  const handleSaveEquipment = (updatedEquipment: Equipment) => {
    setEquipments(
      equipments.map((eq) =>
        eq.id === updatedEquipment.id ? updatedEquipment : eq
      )
    );
    setIsModalOpen(false);
    toast({
      title: "Equipment Updated",
      description: "The equipment details have been updated successfully.",
    });
  };

  // Handle delete equipment
  const handleDelete = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this equipment?"
    );
    if (confirmDelete) {
      setEquipments(equipments.filter((equipment) => equipment.id !== id));
      toast({
        title: "Equipment Deleted",
        description: "The equipment has been removed from your inventory.",
      });
    }
  };

  // Handle sort
  const requestSort = (key: keyof Equipment) => {
    let direction: "asc" | "desc" = "asc";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "asc"
    ) {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Apply sorting
  const sortedEquipments = useMemo(() => {
    if (!sortConfig) return equipments;

    return [...equipments].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [equipments, sortConfig]);

  // Apply search filter
  const filteredEquipments = sortedEquipments.filter(
    (equipment) =>
      equipment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.specifications.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            In Stock
          </Badge>
        );
      case "low-stock":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            Low Stock
          </Badge>
        );
      case "out-of-stock":
        return (
          <Badge variant="destructive" className="hover:bg-destructive/90">
            Stock Out
          </Badge>
        );
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <DashboardLayout userRole="rental" menuItems={getMenuItems("rental")}>
      <div className="container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">My Equipment Inventory</h1>
            <p className="text-muted-foreground">
              Manage your rental equipment and view inventory status
            </p>
          </div>
          <Button onClick={() => navigate("/rental/add-equipments")}>
            <Plus className="mr-2 h-4 w-4" /> Add New Equipment
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search equipment..."
                className="pl-8 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredEquipments.length}{" "}
              {filteredEquipments.length === 1 ? "item" : "items"} found
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => requestSort("name")}
                  >
                    <div className="flex items-center">
                      Equipment
                      {sortConfig?.key === "name" ? (
                        sortConfig.direction === "asc" ? (
                          <ChevronUp className="ml-1 h-4 w-4" />
                        ) : (
                          <ChevronDown className="ml-1 h-4 w-4" />
                        )
                      ) : (
                        <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">Last Updated</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEquipments.length > 0 ? (
                  filteredEquipments.map((equipment) => (
                    <TableRow key={equipment.id} className="group">
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-md bg-muted overflow-hidden">
                            {equipment.image ? (
                              <img
                                src={equipment.image}
                                alt={equipment.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center bg-muted">
                                <Package className="h-5 w-5 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="font-medium">{equipment.name}</div>
                            <div className="text-sm text-muted-foreground line-clamp-1">
                              {equipment.description}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(equipment.status)}</TableCell>
                      <TableCell className="text-right">
                        {equipment.stock}{" "}
                        {equipment.stock === 1 ? "unit" : "units"}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ₹{equipment.price}{" "}
                        <span className="text-xs text-muted-foreground">
                          / {equipment.rentType}
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {formatDate(equipment.updatedAt)}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                            >
                              <MoreVertical className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => handleViewDetails(equipment)}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleEdit(equipment)}
                            >
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() => handleDelete(equipment.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      <div className="flex flex-col items-center justify-center py-6 text-muted-foreground">
                        <Package className="h-10 w-10 mb-2 opacity-30" />
                        <p>No equipment found</p>
                        <p className="text-sm">
                          {searchTerm
                            ? "Try a different search term"
                            : "Add your first piece of equipment to get started"}
                        </p>
                        {!searchTerm && (
                          <Button
                            variant="outline"
                            className="mt-4"
                            onClick={() => navigate("/rental/add-equipments")}
                          >
                            <Plus className="mr-2 h-4 w-4" /> Add Equipment
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      {/* Equipment Modal */}
      <EquipmentModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEquipment(null);
        }}
        equipment={selectedEquipment}
        mode={modalMode}
        onSave={handleSaveEquipment}
      />
    </DashboardLayout>
  );
}
