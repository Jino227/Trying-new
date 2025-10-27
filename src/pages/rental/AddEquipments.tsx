import React, { useState, useCallback, useRef, ChangeEvent } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Camera,
  Star,
  Upload as UploadIcon,
  User,
  Clock,
  Eye,
  BookOpen,
  Package,
  Plus,
  DollarSign,
  ListChecks,
  PackageCheck,
  Hash,
  Type,
  Info,
  X,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { getMenuItems } from "@/lib/sidebar-config";


type RentType = "hourly" | "daily" | "weekly" | "monthly" | "";

export default function AddEquipment() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [specifications, setSpecifications] = useState("");
  const [stock, setStock] = useState<number | "">("");
  const [price, setPrice] = useState<number | "">("");
  const [rentType, setRentType] = useState<RentType>("");
  const [images, setImages] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Handle drag and drop events
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  // Handle file drop
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  }, []);

  // Handle file selection via input
  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  // Process selected files
  const handleFiles = (files: FileList) => {
    const validFiles = Array.from(files).filter(
      (file) => file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024 // 5MB max size
    );

    if (validFiles.length === 0) {
      toast({
        title: "Invalid files",
        description: "Please upload only image files (max 5MB each)",
        variant: "destructive",
      });
      return;
    }

    // Limit to 5 images
    const remainingSlots = 5 - images.length;
    if (remainingSlots <= 0) {
      toast({
        title: "Maximum images reached",
        description: "You can upload up to 5 images per equipment",
        variant: "destructive",
      });
      return;
    }

    const filesToAdd = validFiles.slice(0, remainingSlots);
    setImages((prev) => [...prev, ...filesToAdd]);
  };

  // Remove an image
  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Simulate file upload
  const uploadFiles = async (): Promise<string[]> => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const totalFiles = images.length;
    const uploadedUrls: string[] = [];

    for (let i = 0; i < totalFiles; i++) {
      // Simulate upload progress for each file
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        setUploadProgress(progress);
      }

      // In a real app, you would upload the file to your server here
      // and get back a URL. For now, we'll create a local URL.
      const url = URL.createObjectURL(images[i]);
      uploadedUrls.push(url);
    }

    setIsUploading(false);
    return uploadedUrls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (
      !name ||
      !description ||
      !specifications ||
      stock === "" ||
      price === "" ||
      !rentType
    ) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (images.length === 0) {
      toast({
        title: "Error",
        description: "Please upload at least one image of the equipment",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Upload images first
      const imageUrls = await uploadFiles();

      // Here you would typically make an API call to save the equipment
      console.log({
        name,
        description,
        specifications,
        stock: Number(stock),
        price: Number(price),
        rentType,
        images: imageUrls,
      });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: "Success",
        description: "Equipment added successfully!",
      });

      // Reset form
      setName("");
      setDescription("");
      setSpecifications("");
      setStock("");
      setPrice("");
      setRentType("");
      setImages([]);
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: "Failed to add equipment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <DashboardLayout userRole="rental" menuItems={getMenuItems("rental")}>
      <div className="container mx-auto p-4 md:p-6 max-w-3xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Add New Equipment</h1>
          <p className="text-muted-foreground">
            Fill in the details below to add new equipment to your rental
            inventory
          </p>
        </div>

        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/50">
            <div className="flex items-center space-x-2">
              <PackageCheck className="h-5 w-5 text-orange-500" />
              <CardTitle>Equipment Information</CardTitle>
            </div>
            <CardDescription>
              Enter the details of the equipment you want to add to your rental
              inventory
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Equipment Name */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Type className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="name">Equipment Name *</Label>
                </div>
                <Input
                  id="name"
                  placeholder="e.g., Canon EOS R5 Camera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="description">Description *</Label>
                </div>
                <Textarea
                  id="description"
                  placeholder="Provide a detailed description of the equipment..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[100px]"
                  required
                />
              </div>
              {/* Image Upload */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <Label>Equipment Images *</Label>
                </div>
                <div
                  className={cn(
                    "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-muted-foreground/25 hover:border-primary/50"
                  )}
                  onDragEnter={handleDragOver}
                  onDragOver={handleDragOver}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <UploadIcon className="h-8 w-8 text-muted-foreground" />
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium text-primary">
                        Click to upload
                      </span>{" "}
                      or drag and drop
                    </div>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, JPEG (max 5MB per image, up to 5 images)
                    </p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    multiple
                    onChange={handleFileInputChange}
                  />
                </div>

                {/* Upload Progress */}
                {isUploading && (
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>
                        Uploading {images.length}{" "}
                        {images.length === 1 ? "image" : "images"}...
                      </span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-2" />
                  </div>
                )}

                {/* Image Previews */}
                {images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-2">
                    {images.map((file, index) => {
                      const imageUrl = URL.createObjectURL(file);
                      return (
                        <div key={index} className="relative group">
                          <div className="aspect-square rounded-md overflow-hidden bg-muted">
                            <img
                              src={imageUrl}
                              alt={`Preview ${index + 1}`}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeImage(index);
                            }}
                          >
                            <X className="h-3 w-3" />
                            <span className="sr-only">Remove image</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Specifications */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <ListChecks className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="specifications">Specifications *</Label>
                </div>
                <Textarea
                  id="specifications"
                  placeholder="Enter technical specifications (one per line or as a paragraph)..."
                  value={specifications}
                  onChange={(e) => setSpecifications(e.target.value)}
                  className="min-h-[100px] font-mono text-sm"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Include key specifications like model, resolution, sensor
                  size, etc.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Stock */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor="stock">Available Stock *</Label>
                  </div>
                  <Input
                    id="stock"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={stock}
                    onChange={(e) =>
                      setStock(
                        e.target.value === ""
                          ? ""
                          : parseInt(e.target.value) || ""
                      )
                    }
                    required
                  />
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Label htmlFor="price">Price *</Label>
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground">
                      ₹
                    </span>
                    <Input
                      id="price"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="pl-8"
                      value={price}
                      onChange={(e) =>
                        setPrice(
                          e.target.value === ""
                            ? ""
                            : parseFloat(e.target.value) || ""
                        )
                      }
                      required
                    />
                  </div>
                </div>

                {/* Rent Type */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor="rentType">Rent Type *</Label>
                  </div>
                  <Select
                    value={rentType}
                    onValueChange={(value: RentType) => setRentType(value)}
                    required
                  >
                    <SelectTrigger id="rentType">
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

              <div className="flex justify-between items-center pt-2">
                <div className="text-sm text-muted-foreground">
                  {images.length} of 5 photos
                </div>
                <Button type="submit" disabled={isLoading || isUploading}>
                  {isLoading || isUploading ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                      {isUploading ? "Uploading..." : "Adding Equipment..."}
                    </>
                  ) : (
                    "Add Equipment"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
