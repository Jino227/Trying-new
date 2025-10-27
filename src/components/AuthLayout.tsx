import { ReactNode } from "react";
import blackLogo from "../assets/images/BLACK LOGO.png";

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const AuthLayout = ({
  children,
  title,
  subtitle,
  className,
}: AuthLayoutProps) => {
  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 ${
        className || "bg-gradient-primary"
      }`}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img
            src={blackLogo}
            alt="LensHub Pro"
            className="h-16 mx-auto mb-4"
          />
          {/* <p className="text-white/80">Welcome to Qcamy Portals</p> */}
        </div>

        <div className="bg-card rounded-xl shadow-xl p-8 border backdrop-blur-sm bg-white/90">
          {title && (
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-[#FF8800] to-[#FF6B00] bg-clip-text text-transparent">
                {title}
              </h2>
              {subtitle && (
                <p className="text-muted-foreground mt-2">{subtitle}</p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};
