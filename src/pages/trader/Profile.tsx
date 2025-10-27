import React, { useState, useCallback } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  FileText,
  Package,
  Plus,
  ShoppingCart,
  Trash2,
  TrendingUp,
  Users,
  Upload,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getMenuItems } from "@/lib/sidebar-config";


export default function TraderProfile() {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const processFile = useCallback(
    (file: File) => {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "File size must be less than 5MB",
        });
        return;
      }
      setIsLoading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        setIsLoading(false);
        toast({
          title: "Success",
          description: "Profile photo updated successfully",
        });
      };
      reader.onerror = () => {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Error reading file",
        });
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    },
    [toast]
  );

  const handlePhotoChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && file.type.startsWith("image/")) {
        processFile(file);
      } else if (file) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Please upload an image file",
        });
      }
    },
    [processFile]
  );

  return (
    <>
      <DashboardLayout userRole="trader" menuItems={getMenuItems("trader")}>
        <Card className="max-w-xl mx-auto mt-6">
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center space-y-4">
              <div
                className={`relative group ${
                  isDragging ? "ring-2 ring-[#FF8800] ring-offset-2" : ""
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragging(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragging(false);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file && file.type.startsWith("image/")) {
                    processFile(file);
                  } else if (file) {
                    toast({
                      variant: "destructive",
                      title: "Error",
                      description: "Please upload an image file",
                    });
                  }
                }}
              >
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-[#FF8800] bg-orange-50 group">
                  <img
                    src={photoPreview || "/placeholder.svg"}
                    alt="Profile"
                    className={`w-full h-full object-cover transition-all duration-200 group-hover:scale-110 ${
                      isLoading ? "opacity-50" : ""
                    }`}
                  />
                  <label
                    htmlFor="photo-upload"
                    className={`absolute inset-0 flex items-center justify-center bg-black/50 text-white ${
                      isLoading
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    } rounded-full cursor-pointer transition-all duration-200`}
                  >
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          {isLoading ? (
                            <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent" />
                          ) : (
                            <Upload className="w-6 h-6" />
                          )}
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Upload profile photo</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <span className="sr-only">Upload Photo</span>
                  </label>
                </div>
                <input
                  type="file"
                  id="photo-upload"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                  disabled={isLoading}
                />
              </div>
              <div className="text-center">
                <CardDescription>
                  Click or drag to upload your profile photo
                </CardDescription>
                <CardDescription className="text-xs text-muted-foreground">
                  PNG, JPG up to 5MB
                </CardDescription>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        className={`mt-2 text-sm ${
                          isLoading
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-[#FF8800] hover:text-orange-600"
                        } transition-colors duration-200`}
                        disabled={isLoading}
                      >
                        {isLoading ? "Uploading..." : "Change Photo"}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Click to select a new profile photo</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
            <div>
              <Label>Shop Name</Label>
              <Input defaultValue="Zion Cameras" />
            </div>
            <div>
              <Label>Location</Label>
              <Input defaultValue="Kollam" />
            </div>
            <div>
              <Label>Address</Label>
              <Input defaultValue="kaikkara Building, Vadanyattukotta,Chinnakada P.O" />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" defaultValue="zioncameras@trader.com" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input defaultValue="+91 9876543210" />
            </div>
            <div>
              <Label>Pan No</Label>
              <Input defaultValue="AWQPS7861K" />
            </div>
            <div className="flex justify-between items-center pt-4">
              <Button>Update Profile</Button>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" /> Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </DashboardLayout>
      <Toaster />
    </>
  );
}
