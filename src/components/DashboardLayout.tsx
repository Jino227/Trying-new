import { ReactNode, useState } from "react";
import blackLogo from "../assets/images/BLACK LOGO.png";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DashboardLayoutProps {
  children: ReactNode;
  userRole: "photographer" | "trader" | "rental";
  menuItems: Array<{
    title: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
}

function AppSidebar({
  userRole,
  menuItems,
}: {
  userRole: string;
  menuItems: DashboardLayoutProps["menuItems"];
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { open } = useSidebar();

  const isActive = (path: string) => location.pathname === path;

  const getRoleColor = () => {
    switch (userRole) {
      case "photographer":
        return "bg-[#FF8800]";
      case "trader":
        return "bg-[#FF8800]";
      case "rental":
        return "bg-[#FF8800]";
      default:
        return "bg-primary";
    }
  };

  const getRoleTitle = () => {
    switch (userRole) {
      case "photographer":
        return "Photographer";
      case "trader":
        return "Trader";
      case "rental":
        return "Rental Provider";
      default:
        return "User";
    }
  };

  return (
    <Sidebar className={!open ? "w-14" : "w-64"} collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="mb-4">
            <div className="flex items-center space-x-2">
              {open ? (
                <img src={blackLogo} alt="Qcamy Portals" className="h-8" />
              ) : (
                <div
                  className={`w-8 h-8 rounded-full ${getRoleColor()} flex items-center justify-center`}
                >
                  <span className="text-xs font-semibold text-white">
                    {getRoleTitle().charAt(0)}
                  </span>
                </div>
              )}
              {open && (
                <p className="text-xs text-muted-foreground">
                  {getRoleTitle()}
                </p>
              )}
            </div>
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className={
                        isActive(item.url)
                          ? "bg-[#FF8800] text-white font-medium"
                          : "hover:bg-muted/50"
                      }
                    >
                      <button
                        onClick={() => navigate(item.url)}
                        className="w-full flex items-center space-x-3 p-3 rounded-lg transition-colors"
                      >
                        <IconComponent className="h-5 w-5" />
                        {open && <span>{item.title}</span>}
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export function DashboardLayout({
  children,
  userRole,
  menuItems,
}: DashboardLayoutProps) {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");

    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account.",
    });

    navigate("/");
  };

  const userName = localStorage.getItem("userName") || "User";
  const userEmail = localStorage.getItem("userEmail") || "";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar userRole={userRole} menuItems={menuItems} />

        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b bg-card flex items-center justify-between px-6">
            <div className="flex items-center space-x-4">
              <SidebarTrigger />
              <h1 className="text-xl font-semibold text-foreground">
                Qcamy Portals
              </h1>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt={userName} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {userName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:block">{userName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{userName}</p>
                  <p className="text-xs text-muted-foreground">{userEmail}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => navigate(`/${userRole}/profile`)}
                >
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                {/* <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem> */}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <main className="flex-1 p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
