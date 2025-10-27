import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, Calendar, Clock, Eye, Link2, Star, Upload, User } from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";


export default function Links() {
  const [website, setWebsite] = useState("");
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Links saved successfully!");
  };

  return (
    <DashboardLayout userRole="photographer"  menuItems={getMenuItems("photographer")}>
      <Card className="max-w-xl mx-auto mt-6">
        <CardHeader>
          <CardTitle>My Links</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Website URL"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
            <Input
              placeholder="Instagram Handle"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
            />
            <Input
              placeholder="Facebook Page"
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
            />
            <Button type="submit">Save Links</Button>
          </form>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}