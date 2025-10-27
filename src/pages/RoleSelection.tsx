import { useNavigate } from "react-router-dom";
import { Camera, ShoppingCart, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AuthLayout } from "@/components/AuthLayout";

const userRoles = [
  {
    id: "photographer",
    title: "Photographer",
    description: "Manage bookings, upload work, and showcase your portfolio",
    icon: Camera,
    color: "bg-[#FF8800]",
    route: "/photographer/login"
  },
  {
    id: "trader",
    title: "Trader",
    description: "Manage products, orders, and sales reports",
    icon: ShoppingCart,
    color: "bg-[#FF8800]",
    route: "/trader/login"
  },
  {
    id: "rental",
    title: "Rental",
    description: "List equipment, manage bookings, and track inventory",
    icon: Package,
    color: "bg-[#FF8800]",
    route: "/rental/login"
  }
];

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <AuthLayout 
      title="Welcome to Qcamy Portals" 
      subtitle="Choose your role to continue" 
      className="bg-gradient-to-br from-orange-50 to-white relative overflow-hidden"
    >
      <div 
        className="absolute inset-0 z-0 animate-float" 
        style={{ 
          backgroundImage: 'url(/src/assets/images/pattern.svg)', 
          opacity: 0.5,
          backgroundSize: '400px 400px'
        }} 
      />
      <div className="space-y-6 max-w-md mx-auto relative z-10">
        {userRoles.map((role) => {
          const IconComponent = role.icon;
          return (
            <Card 
              key={role.id} 
              className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-[1.03] bg-white/95 border-2 border-transparent hover:border-[#FF8800]/20 rounded-xl overflow-hidden group"
              onClick={() => navigate(role.route)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-xl ${role.color} bg-gradient-to-br from-[#FF8800] to-[#FF6B00] transform transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 shadow-lg`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold bg-gradient-to-r from-[#FF8800] to-[#FF6B00] bg-clip-text text-transparent">{role.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{role.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
        
        <div className="pt-8 text-center">
          <p className="text-sm text-muted-foreground mb-2">Don't have an account?</p>
          <Button 
            variant="outline" 
            onClick={() => navigate("/register")}
            className="w-full bg-gradient-to-r from-[#FF8800] to-[#FF6B00] text-white hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 rounded-xl"
          >
            Create Account
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
}