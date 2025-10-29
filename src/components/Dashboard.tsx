import { Card } from "@/components/ui/card";
import { Gauge, AlertTriangle, CheckCircle, Calendar } from "lucide-react";

interface DashboardProps {
  currentMileage: number;
  lastServiceMileage: number;
  serviceInterval: number;
  totalServices: number;
}

export const Dashboard = ({
  currentMileage,
  lastServiceMileage,
  serviceInterval,
  totalServices,
}: DashboardProps) => {
  const mileageSinceService = currentMileage - lastServiceMileage;
  const mileageUntilService = serviceInterval - mileageSinceService;
  const progressPercentage = (mileageSinceService / serviceInterval) * 100;
  
  const isOverdue = mileageUntilService < 0;
  const isDueSoon = mileageUntilService > 0 && mileageUntilService < 2000;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-card border-border p-6 shadow-card hover-scale transition-smooth">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Current Mileage</h3>
          <Gauge className="h-6 w-6 text-primary" />
        </div>
        <p className="text-3xl font-bold text-primary">{currentMileage.toLocaleString()} km</p>
      </Card>

      <Card className={`p-6 shadow-card transition-smooth hover-scale ${
        isOverdue 
          ? "bg-destructive/10 border-destructive" 
          : isDueSoon 
          ? "bg-warning/10 border-warning" 
          : "bg-success/10 border-success"
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Service Status</h3>
          {isOverdue ? (
            <AlertTriangle className="h-6 w-6 text-destructive" />
          ) : isDueSoon ? (
            <AlertTriangle className="h-6 w-6 text-warning" />
          ) : (
            <CheckCircle className="h-6 w-6 text-success" />
          )}
        </div>
        <p className="text-3xl font-bold mb-2">
          {isOverdue ? (
            <span className="text-destructive">{Math.abs(mileageUntilService).toLocaleString()} km overdue</span>
          ) : (
            <span className={isDueSoon ? "text-warning" : "text-success"}>
              {mileageUntilService.toLocaleString()} km
            </span>
          )}
        </p>
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className={`h-full transition-smooth ${
              isOverdue 
                ? "bg-destructive" 
                : isDueSoon 
                ? "bg-warning" 
                : "bg-success"
            }`}
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          />
        </div>
      </Card>

      <Card className="bg-card border-border p-6 shadow-card hover-scale transition-smooth">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Total Services</h3>
          <Calendar className="h-6 w-6 text-primary" />
        </div>
        <p className="text-3xl font-bold text-primary">{totalServices}</p>
        <p className="text-sm text-muted-foreground mt-2">Complete service history</p>
      </Card>
    </div>
  );
};
