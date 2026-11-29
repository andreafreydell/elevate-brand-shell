import { Shield, RefreshCw, Truck, Wrench, Ban, Gem, Heart } from "lucide-react";

const trustItems = {
  full: [
    { icon: Shield, text: "Individual Velvet Pouches" },
    { icon: Wrench, text: "Care in Every Detail" },
    { icon: Truck, text: "Signature GEA Bag" },
    { icon: Gem, text: "Clear Product Details" },
    { icon: Heart, text: "Yours to Keep" },
    { icon: Ban, text: "Mix Your Favorites" },
  ],
  compact: [
    { icon: Ban, text: "Mix Your Favorites" },
    { icon: Shield, text: "Individual Velvet Pouches" },
    { icon: Truck, text: "Thoughtful Gifting" },
  ],
};

interface TrustStripProps {
  variant?: "full" | "compact";
  className?: string;
}

export const TrustStrip = ({ variant = "full", className = "" }: TrustStripProps) => {
  const items = trustItems[variant];

  return (
    <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 ${className}`}>
      {items.map((item) => (
        <div
          key={item.text}
          className="flex items-center gap-1.5 text-[10px] tracking-[0.15em] uppercase font-sans text-muted-foreground"
        >
          <item.icon className="h-3.5 w-3.5 stroke-[1.5]" />
          <span>{item.text}</span>
        </div>
      ))}
    </div>
  );
};
