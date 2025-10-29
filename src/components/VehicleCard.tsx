import { Car } from "lucide-react";
import { Card } from "@/components/ui/card";

interface VehicleCardProps {
  name: string;
  plateNumber: string;
  imageUrl?: string;
  onClick?: () => void;
}

export const VehicleCard = ({ name, plateNumber, imageUrl, onClick }: VehicleCardProps) => {
  return (
    <Card 
      className="p-6 cursor-pointer hover-scale transition-smooth shadow-card border-border"
      onClick={onClick}
    >
      <div className="flex flex-col items-center gap-4">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name}
            className="w-32 h-24 object-contain"
          />
        ) : (
          <div className="w-32 h-24 bg-accent rounded-lg flex items-center justify-center">
            <Car className="w-16 h-16 text-accent-foreground" />
          </div>
        )}
        <div className="text-center">
          <h3 className="font-bold text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground">{plateNumber}</p>
        </div>
      </div>
    </Card>
  );
};
