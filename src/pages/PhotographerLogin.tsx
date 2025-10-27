import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/AuthLayout";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Camera } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function PhotographerLogin() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    
    setTimeout(() => {
      localStorage.setItem("userRole", "photographer");
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("isAuthenticated", "true");
      
      toast({
        title: "Welcome back!",
        description: "Successfully signed in as Photographer.",
      });
      
      navigate("/photographer/dashboard");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <AuthLayout title="Photographer Login" subtitle="Access your photography dashboard">
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/")}
          className="mb-4 p-0 h-auto text-muted-foreground hover:text-foreground transition-colors duration-200 hover:-translate-x-1 transform"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to role selection
        </Button>

        <div className="flex justify-center mb-6">
          <div className="p-3 bg-primary rounded-full animate-fade-in hover:scale-110 transition-transform duration-300">
            <Camera className="h-8 w-8 text-primary-foreground" />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="photographer@example.com"
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              {...register("password")}
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-sm text-destructive mt-1">{errors.password.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Button
              variant="link"
              className="p-0 h-auto hover:text-primary transition-colors duration-200"
              onClick={() => navigate("/register")}
            >
              Create account
            </Button>
          </p>
        </div>

        <div className="text-center pt-4 border-t">
          <p className="text-xs text-muted-foreground">Demo credentials: any email/password</p>
        </div>
      </div>
    </AuthLayout>
  );
}