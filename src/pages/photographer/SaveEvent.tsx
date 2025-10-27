import React, { useState } from "react";

import { Input } from "@/components/ui/input";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, Clock, Eye, Link2, Star, Upload, User } from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";

export default function SaveEvent() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Event '${title}' saved for ${date}`);
  };

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <Card className="max-w-xl mx-auto mt-6">
        <CardHeader>
          <CardTitle>Save New Event</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Event Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <Button type="submit">Save Event</Button>
          </form>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
