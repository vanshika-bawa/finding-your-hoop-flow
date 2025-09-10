import { cn } from "@/lib/utils";

interface AnimatedHoopProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const AnimatedHoop = ({ size = "md", className }: AnimatedHoopProps) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20", 
    lg: "w-32 h-32",
    xl: "w-48 h-48",
  };

  return (
    <div className={cn("relative", className)}>
      {/* Main spinning hoop */}
      <div 
        className={cn(
          "rounded-full border-4 animate-spin-slow",
          "border-transparent border-t-coral border-r-pink border-b-orange border-l-coral/50",
          "shadow-glow",
          sizeClasses[size]
        )}
      />
      
      {/* Inner glow effect */}
      <div 
        className={cn(
          "absolute inset-2 rounded-full",
          "bg-gradient-to-r from-coral/20 via-pink/30 to-orange/20",
          "animate-pulse-glow"
        )}
      />
      
      {/* Floating particles */}
      <div className="absolute -inset-4">
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-coral rounded-full animate-float opacity-60" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/2 right-0 w-1.5 h-1.5 bg-pink rounded-full animate-float opacity-60" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-orange rounded-full animate-float opacity-60" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-0 w-1.5 h-1.5 bg-coral/80 rounded-full animate-float opacity-60" style={{ animationDelay: '1.5s' }} />
      </div>
    </div>
  );
};