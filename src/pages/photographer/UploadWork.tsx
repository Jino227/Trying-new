import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Upload, Image, Tag, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getMenuItems } from "@/lib/sidebar-config";


const uploadSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().min(1, "Please select a category"),
  location: z.string().min(1, "Location is required"),
  tags: z.string().min(1, "Please add at least one tag"),
  eventDate: z.string().min(1, "Event date is required"),
});

type UploadForm = z.infer<typeof uploadSchema>;

export default function UploadWork() {
  const { toast } = useToast();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<UploadForm>({
    resolver: zodResolver(uploadSchema),
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);
  };

  const onSubmit = async (data: UploadForm) => {
    if (selectedFiles.length === 0) {
      toast({
        title: "No images selected",
        description: "Please select at least one image to upload.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      toast({
        title: "Images uploaded successfully!",
        description: `${selectedFiles.length} images have been added to your gallery.`,
      });
      
      reset();
      setSelectedFiles([]);
      setIsUploading(false);
    }, 3000);
  };

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Upload Work</h1>
          <p className="text-muted-foreground">Add your latest photography work to your portfolio</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Upload Images</span>
              </CardTitle>
              <CardDescription>Select and upload your photography work</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Label htmlFor="images">Select Images</Label>
                  <Input
                    id="images"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                  />
                  {selectedFiles.length > 0 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {selectedFiles.length} file(s) selected
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="title">Project Title</Label>
                  <Input
                    id="title"
                    {...register("title")}
                    placeholder="e.g., Sarah & John's Wedding"
                  />
                  {errors.title && (
                    <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    {...register("description")}
                    placeholder="Describe the project, client experience, special moments captured..."
                    rows={4}
                  />
                  {errors.description && (
                    <p className="text-sm text-destructive mt-1">{errors.description.message}</p>
                  )}
                </div>

                <div>
                  <Label>Category</Label>
                  <Select onValueChange={(value) => setValue("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select photography category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wedding">Wedding Photography</SelectItem>
                      <SelectItem value="portrait">Portrait Photography</SelectItem>
                      <SelectItem value="event">Event Photography</SelectItem>
                      <SelectItem value="corporate">Corporate Photography</SelectItem>
                      <SelectItem value="family">Family Photography</SelectItem>
                      <SelectItem value="maternity">Maternity Photography</SelectItem>
                      <SelectItem value="engagement">Engagement Photography</SelectItem>
                      <SelectItem value="product">Product Photography</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-destructive mt-1">{errors.category.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    {...register("location")}
                    placeholder="e.g., Central Park, New York"
                  />
                  {errors.location && (
                    <p className="text-sm text-destructive mt-1">{errors.location.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="eventDate">Event Date</Label>
                  <Input
                    id="eventDate"
                    type="date"
                    {...register("eventDate")}
                  />
                  {errors.eventDate && (
                    <p className="text-sm text-destructive mt-1">{errors.eventDate.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    {...register("tags")}
                    placeholder="e.g., wedding, outdoor, sunset, romantic (comma-separated)"
                  />
                  {errors.tags && (
                    <p className="text-sm text-destructive mt-1">{errors.tags.message}</p>
                  )}
                </div>

                <Button type="submit" className="w-full" disabled={isUploading}>
                  {isUploading ? "Uploading..." : "Upload Images"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Upload Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Guidelines</CardTitle>
              <CardDescription>Tips for showcasing your best work</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Image className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Image Quality</h4>
                    <p className="text-sm text-muted-foreground">
                      Upload high-resolution images (minimum 1920px width) for best display quality.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Tag className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Effective Tags</h4>
                    <p className="text-sm text-muted-foreground">
                      Use relevant tags like "wedding", "portrait", "outdoor" to help clients discover your work.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium">Location Details</h4>
                    <p className="text-sm text-muted-foreground">
                      Include specific location information to showcase the variety of venues you work with.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">Supported Formats</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-muted rounded-md text-xs">JPEG</span>
                  <span className="px-2 py-1 bg-muted rounded-md text-xs">PNG</span>
                  <span className="px-2 py-1 bg-muted rounded-md text-xs">WEBP</span>
                  <span className="px-2 py-1 bg-muted rounded-md text-xs">HEIC</span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">Best Practices</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Curate your best work only</li>
                  <li>• Write engaging descriptions</li>
                  <li>• Include client testimonials when possible</li>
                  <li>• Update your portfolio regularly</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}