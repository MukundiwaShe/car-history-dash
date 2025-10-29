import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Gauge, Wrench } from "lucide-react";
import { format } from "date-fns";

interface ServiceCardProps {
  id: string;
  date: string;
  mileage: number;
  serviceType: string;
  description: string;
  partsChanged: string[];
  cost?: number;
}

export const ServiceCard = ({
  date,
  mileage,
  serviceType,
  description,
  partsChanged,
  cost,
}: ServiceCardProps) => {
  return (
    <Card className="bg-card border-border p-6 transition-smooth hover:border-primary/50 hover:shadow-glow">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <Badge className="bg-primary text-primary-foreground hover:bg-primary/90">
              {serviceType}
            </Badge>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Calendar className="h-4 w-4" />
              <span>{format(new Date(date), "MMM dd, yyyy")}</span>
            </div>
          </div>
          
          <p className="text-foreground mb-4">{description}</p>
          
          {partsChanged.length > 0 && (
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <Wrench className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-foreground">Parts Changed:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {partsChanged.map((part, index) => (
                  <Badge key={index} variant="secondary" className="bg-secondary text-secondary-foreground">
                    {part}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 text-foreground font-bold text-lg">
            <Gauge className="h-5 w-5 text-primary" />
            <span>{mileage.toLocaleString()} km</span>
          </div>
          {cost && (
            <div className="text-muted-foreground text-sm">
              ${cost.toFixed(2)}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
