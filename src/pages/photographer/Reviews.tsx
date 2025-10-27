import React from "react";

import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as BigCalendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useNavigate } from "react-router-dom";
import { BookOpen, Calendar, Clock, Eye, Link2, Star, Upload, User } from "lucide-react";
import { getMenuItems } from "@/lib/sidebar-config";


const localizer = momentLocalizer(moment);


export default function Reviews() {
  const mockReviews = [
    { id: 1, name: "John Doe", rating: 5, comment: "Amazing work!" },
    { id: 2, name: "Jane Smith", rating: 4, comment: "Loved the photos!" },
  ];

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <Card className="max-w-3xl mx-auto mt-6">
        <CardHeader>
          <CardTitle>Client Reviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockReviews.map((review) => (
            <div key={review.id} className="border p-4 rounded-md">
              <div className="font-semibold">{review.name}</div>
              <div className="text-yellow-500">{"★".repeat(review.rating)}</div>
              <div className="text-muted-foreground mt-1">{review.comment}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}