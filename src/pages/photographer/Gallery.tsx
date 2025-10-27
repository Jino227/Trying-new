import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Eye,
  Download,
  Share2,
  Search,
  Filter,
  Grid,
  List,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { getMenuItems } from "@/lib/sidebar-config";


const mockGalleryItems = [
  {
    id: 1,
    title: "Sarah & Michael's Wedding",
    category: "wedding",
    location: "Sunset Gardens, California",
    date: "2024-01-15",
    images: 487,
    views: 2345,
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
    tags: ["wedding", "outdoor", "sunset", "romantic"],
    description:
      "A beautiful outdoor wedding ceremony at sunset with romantic golden hour photography.",
  },
  {
    id: 2,
    title: "ABC Corp Headshots",
    category: "corporate",
    location: "ABC Corp Headquarters",
    date: "2024-01-10",
    images: 156,
    views: 892,
    coverImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    tags: ["corporate", "headshots", "professional", "business"],
    description:
      "Professional corporate headshots for executive team and key personnel.",
  },
  {
    id: 3,
    title: "Tom & Sarah Engagement",
    category: "engagement",
    location: "Beach Pier, Santa Monica",
    date: "2024-01-08",
    images: 89,
    views: 1456,
    coverImage:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400&h=300&fit=crop",
    tags: ["engagement", "beach", "sunset", "couple"],
    description:
      "Romantic engagement session at Santa Monica pier during golden hour.",
  },
  {
    id: 4,
    title: "Rodriguez Family Portrait",
    category: "family",
    location: "Central Park Studio",
    date: "2024-01-05",
    images: 67,
    views: 634,
    coverImage:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop",
    tags: ["family", "portrait", "studio", "children"],
    description:
      "Warm family portrait session capturing precious moments with three generations.",
  },
  {
    id: 5,
    title: "Maria's Maternity Shoot",
    category: "maternity",
    location: "Garden Studio",
    date: "2024-01-03",
    images: 78,
    views: 987,
    coverImage:
      "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=400&h=300&fit=crop",
    tags: ["maternity", "garden", "natural", "expecting"],
    description:
      "Beautiful maternity photography session celebrating the miracle of new life.",
  },
  {
    id: 6,
    title: "Tech Startup Launch Event",
    category: "event",
    location: "Innovation Hub, Downtown",
    date: "2023-12-28",
    images: 234,
    views: 1123,
    coverImage:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
    tags: ["event", "corporate", "launch", "technology"],
    description:
      "Dynamic event photography covering product launch with networking and presentations.",
  },
];

export default function Gallery() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const itemsPerPage = 6;

  // Filter items based on search and category
  const filteredItems = mockGalleryItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      wedding: "bg-pink-100 text-pink-800 border-pink-200",
      corporate: "bg-blue-100 text-blue-800 border-blue-200",
      engagement: "bg-purple-100 text-purple-800 border-purple-200",
      family: "bg-green-100 text-green-800 border-green-200",
      maternity: "bg-yellow-100 text-yellow-800 border-yellow-200",
      event: "bg-orange-100 text-orange-800 border-orange-200",
    };
    return colors[category] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Gallery</h1>
          <p className="text-muted-foreground">
            Showcase your photography portfolio and manage your work
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by title or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="wedding">Wedding</SelectItem>
              <SelectItem value="corporate">Corporate</SelectItem>
              <SelectItem value="engagement">Engagement</SelectItem>
              <SelectItem value="family">Family</SelectItem>
              <SelectItem value="maternity">Maternity</SelectItem>
              <SelectItem value="event">Event</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="text-sm text-muted-foreground">
          Showing {filteredItems.length} of {mockGalleryItems.length} projects
        </div>

        {/* Gallery Items */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }
        >
          {currentItems.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              {viewMode === "grid" ? (
                <div>
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className={getCategoryColor(item.category)}>
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {item.description}
                    </p>

                    <div className="flex justify-between items-center text-sm text-muted-foreground mb-3">
                      <span>{item.images} images</span>
                      {/* <span>{item.views} views</span> */}
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-muted rounded-md text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="px-2 py-1 bg-muted rounded-md text-xs">
                          +{item.tags.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{item.title}</DialogTitle>
                            <DialogDescription>
                              {item.description}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <img
                              src={item.coverImage}
                              alt={item.title}
                              className="w-full h-64 object-cover rounded-lg"
                            />
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Location:</span>{" "}
                                {item.location}
                              </div>
                              <div>
                                <span className="font-medium">Date:</span>{" "}
                                {item.date}
                              </div>
                              <div>
                                <span className="font-medium">Images:</span>{" "}
                                {item.images}
                              </div>
                              {/* <div>
                                <span className="font-medium">Views:</span> {item.views}
                              </div> */}
                            </div>
                            <div>
                              <span className="font-medium">Tags:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {item.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-1 bg-muted rounded-md text-xs"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              ) : (
                <CardContent className="p-4">
                  <div className="flex space-x-4">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-32 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <Badge className={getCategoryColor(item.category)}>
                          {item.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          {item.images} images • {item.date}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={
                    currentPage === 1
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>

              {[...Array(totalPages)].map((_, i) => (
                <PaginationItem key={i + 1}>
                  <PaginationLink
                    onClick={() => setCurrentPage(i + 1)}
                    isActive={currentPage === i + 1}
                    className="cursor-pointer"
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </DashboardLayout>
  );
}
