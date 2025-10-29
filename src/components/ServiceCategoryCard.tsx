import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ServiceCategoryCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  onClick?: () => void;
}

export const ServiceCategoryCard = ({ icon: Icon, title, subtitle, onClick }: ServiceCategoryCardProps) => {
  return (
    <Card 
      className="p-4 cursor-pointer hover-scale transition-smooth bg-accent/50 border-accent"
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
          <Icon className="w-6 h-6 text-accent-foreground" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground text-sm">{title}</h4>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
    </Card>
  );
};
