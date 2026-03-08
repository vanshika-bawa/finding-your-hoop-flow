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
      <div
        className={cn(
          "rounded-full border-4 animate-spin-slow",
          "border-transparent border-t-primary border-r-primary/60 border-b-white/20 border-l-primary/40",
          "shadow-glow",
          sizeClasses[size]
        )}
      />
      <div
        className={cn(
          "absolute inset-2 rounded-full",
          "bg-gradient-to-r from-primary/20 via-white/10 to-primary/10",
          "animate-pulse-glow"
        )}
      />
      <div className="absolute -inset-4">
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full animate-float opacity-60" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/2 right-0 w-1.5 h-1.5 bg-white/50 rounded-full animate-float opacity-60" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-primary/60 rounded-full animate-float opacity-60" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-0 w-1.5 h-1.5 bg-white/30 rounded-full animate-float opacity-60" style={{ animationDelay: '1.5s' }} />
      </div>
    </div>
  );
};
