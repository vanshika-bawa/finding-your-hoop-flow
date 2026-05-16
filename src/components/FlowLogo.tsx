import { cn } from "@/lib/utils";

const FlowLogo = ({ className = "", height = 32 }: { className?: string; height?: number }) => {
  const fontSize = height * 0.55;

  return (
    <span
      className={cn("font-heading font-extrabold tracking-tight leading-none", className)}
      style={{ fontSize }}
    >
      finding<span className="text-primary">yourflow</span>
    </span>
  );
};

export default FlowLogo;
