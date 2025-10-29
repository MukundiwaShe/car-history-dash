import { useState, useEffect } from "react";
import { Dashboard } from "@/components/Dashboard";
import { ServiceCard } from "@/components/ServiceCard";
import { AddServiceDialog } from "@/components/AddServiceDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Calendar, FileText, Shield } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import logo from "@/assets/logo.png";
import heroCar from "@/assets/hero-car.jpg";
import serviceTools from "@/assets/service-tools.jpg";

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
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] overflow-hidden rounded-b-3xl mb-12">
          <div className="absolute inset-0">
            <img 
              src={heroCar} 
              alt="Professional car service" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent"></div>
          </div>
          
          <div className="relative h-full flex flex-col justify-between p-8 md:p-12">
            {/* Header with Logo */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 animate-fade-in">
                <img 
                  src={logo} 
                  alt="Car Service Tracker Logo" 
                  className="h-16 w-16 md:h-20 md:w-20 hover-scale transition-smooth"
                />
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold text-foreground">
                    Car Service Tracker
                  </h1>
                  <p className="text-muted-foreground text-lg">Your complete vehicle maintenance companion</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
                  <DialogTrigger asChild>
                    <Button variant="secondary" className="hover-scale">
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
              </div>
            </div>
            
            {/* Hero Content */}
            <div className="max-w-2xl animate-fade-in">
              <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                Never Miss a Service Again
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Track maintenance, document repairs, and maintain complete service history for maximum resale value
              </p>
              <AddServiceDialog onAddService={handleAddService} />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 md:px-8 mb-12">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover-scale transition-smooth cursor-pointer">
              <Calendar className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Track Intervals</h3>
              <p className="text-muted-foreground">Get notified when your next service is due based on mileage</p>
            </div>
            
            <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover-scale transition-smooth cursor-pointer">
              <FileText className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Document Everything</h3>
              <p className="text-muted-foreground">Keep detailed records of all maintenance and repairs</p>
            </div>
            
            <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 hover-scale transition-smooth cursor-pointer">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Resale Value</h3>
              <p className="text-muted-foreground">Complete service history increases buyer confidence</p>
            </div>
          </div>
        </section>

        {/* Dashboard Section */}
        <section className="px-4 md:px-8 mb-12">
          <Dashboard
            currentMileage={currentMileage}
            lastServiceMileage={lastServiceMileage}
            serviceInterval={serviceInterval}
            totalServices={services.length}
          />
        </section>

        {/* Service History Section */}
        <section className="px-4 md:px-8 mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-foreground">Service History</h2>
            {services.length > 0 && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <FileText className="h-5 w-5" />
                <span>{services.length} record{services.length !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
          {services.length === 0 ? (
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={serviceTools} 
                alt="Car service tools and dashboard" 
                className="w-full h-64 object-cover opacity-20"
              />
              <div className="absolute inset-0 flex items-center justify-center flex-col bg-card/80 backdrop-blur">
                <FileText className="h-16 w-16 text-primary mb-4 animate-pulse" />
                <p className="text-foreground text-xl font-semibold mb-2">
                  No service records yet
                </p>
                <p className="text-muted-foreground text-lg mb-6">
                  Start tracking your vehicle's maintenance history today!
                </p>
                <AddServiceDialog onAddService={handleAddService} />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {services.map((service, index) => (
                <div 
                  key={service.id} 
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ServiceCard {...service} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Index;
