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


const mockEvents = [
  { id: 1, title: "Wedding Shoot", start: new Date("2025-08-01"), end: new Date("2025-08-01") },
  { id: 2, title: "Pre-wedding at Beach", start: new Date("2025-08-05"), end: new Date("2025-08-05") },
];

export default function CalendarEvent() {
  const navigate = useNavigate();

  const handleSaveEventClick = () => {
    navigate("/photographer/SubmitEvent");
  };

  return (
    <DashboardLayout userRole="photographer" menuItems={getMenuItems("photographer")}>
      <Card className="max-w-5xl mx-auto mt-6">
        <CardHeader className="flex justify-between items-center">
          <CardTitle>Event Calendar</CardTitle>
          <Button onClick={handleSaveEventClick}>Save New Event</Button>
        </CardHeader>
        <CardContent className="h-[500px]">
          <BigCalendar
            localizer={localizer}
            events={mockEvents}
            startAccessor="start"
            endAccessor="end"
            style={{ height: "100%" }}
          />
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
