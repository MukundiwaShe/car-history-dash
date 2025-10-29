import { useState, useEffect } from "react";
import { Dashboard } from "@/components/Dashboard";
import { ServiceCard } from "@/components/ServiceCard";
import { AddServiceDialog } from "@/components/AddServiceDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Car, Settings } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";

interface ServiceRecord {
  id: string;
  date: string;
  mileage: number;
  serviceType: string;
  description: string;
  partsChanged: string[];
  cost?: number;
}

const Index = () => {
  const [currentMileage, setCurrentMileage] = useState(0);
  const [serviceInterval, setServiceInterval] = useState(15000);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedMileage = localStorage.getItem("currentMileage");
    const savedInterval = localStorage.getItem("serviceInterval");
    const savedServices = localStorage.getItem("services");

    if (savedMileage) setCurrentMileage(parseInt(savedMileage));
    if (savedInterval) setServiceInterval(parseInt(savedInterval));
    if (savedServices) setServices(JSON.parse(savedServices));
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("currentMileage", currentMileage.toString());
    localStorage.setItem("serviceInterval", serviceInterval.toString());
    localStorage.setItem("services", JSON.stringify(services));
  }, [currentMileage, serviceInterval, services]);

  const handleAddService = (newService: Omit<ServiceRecord, "id">) => {
    const service = {
      ...newService,
      id: Date.now().toString(),
    };
    setServices([service, ...services]);
    toast.success("Service record added successfully!");
  };

  const lastServiceMileage = services.length > 0 ? services[0].mileage : 0;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-3 rounded-lg shadow-glow">
              <Car className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Car Service Tracker
              </h1>
              <p className="text-muted-foreground">Maintain your complete service history</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary">
                  <Settings className="h-5 w-5 mr-2" />
                  Settings
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-foreground">Settings</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentMileage" className="text-foreground">
                      Current Mileage (km)
                    </Label>
                    <Input
                      id="currentMileage"
                      type="number"
                      value={currentMileage}
                      onChange={(e) => setCurrentMileage(parseInt(e.target.value) || 0)}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="serviceInterval" className="text-foreground">
                      Service Interval (km)
                    </Label>
                    <Input
                      id="serviceInterval"
                      type="number"
                      value={serviceInterval}
                      onChange={(e) => setServiceInterval(parseInt(e.target.value) || 15000)}
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                </div>
                <Button onClick={() => setSettingsOpen(false)} className="gradient-primary">
                  Save Settings
                </Button>
              </DialogContent>
            </Dialog>
            
            <AddServiceDialog onAddService={handleAddService} />
          </div>
        </div>

        {/* Dashboard */}
        <div className="mb-8">
          <Dashboard
            currentMileage={currentMileage}
            lastServiceMileage={lastServiceMileage}
            serviceInterval={serviceInterval}
            totalServices={services.length}
          />
        </div>

        {/* Service History */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Service History</h2>
          {services.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                No service records yet. Add your first service to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {services.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
