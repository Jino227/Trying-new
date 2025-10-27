import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Equipment = {
  id: string;
  name: string;
  description: string;
  specifications: string;
  stock: number;
  price: number;
  rentType: string;
  status: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
};

interface EquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipment: Equipment | null;
  mode: "view" | "edit";
  onSave?: (equipment: Equipment) => void;
}

export function EquipmentModal({
  isOpen,
  onClose,
  equipment,
  mode,
  onSave,
}: EquipmentModalProps) {
  if (!equipment) return null;

  const isViewMode = mode === "view";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex justify-between items-center">
            {isViewMode ? "Equipment Details" : "Edit Equipment"}
            {/* <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button> */}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Equipment Name</Label>
              <Input
                id="name"
                value={equipment.name}
                readOnly={isViewMode}
                onChange={(e) => (equipment.name = e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                type="number"
                value={equipment.stock}
                readOnly={isViewMode}
                onChange={(e) =>
                  (equipment.stock = parseInt(e.target.value) || 0)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground">
                  ₹
                </span>
                <Input
                  id="price"
                  type="number"
                  value={equipment.price}
                  readOnly={isViewMode}
                  onChange={(e) =>
                    (equipment.price = parseFloat(e.target.value) || 0)
                  }
                  className="pl-8"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rentType">Rent Type</Label>
              <Select value={equipment.rentType} disabled={isViewMode}>
                <SelectTrigger>
                  <SelectValue placeholder="Select rent type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={equipment.description}
              readOnly={isViewMode}
              onChange={(e) => (equipment.description = e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="specifications">Specifications</Label>
            <Textarea
              id="specifications"
              value={equipment.specifications}
              readOnly={isViewMode}
              onChange={(e) => (equipment.specifications = e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Image</Label>
            {equipment.image ? (
              <div className="border rounded-md p-2">
                <img
                  src={equipment.image}
                  alt={equipment.name}
                  className="h-40 object-contain w-full"
                />
              </div>
            ) : (
              <div className="border-2 border-dashed rounded-md p-8 text-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Created</p>
              <p className="text-sm">
                {new Date(equipment.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Last Updated</p>
              <p className="text-sm">
                {new Date(equipment.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            {isViewMode ? "Close" : "Cancel"}
          </Button>
          {!isViewMode && (
            <Button onClick={() => onSave && onSave(equipment)}>
              Save Changes
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
