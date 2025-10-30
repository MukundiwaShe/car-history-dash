import { useState, useEffect } from "react";
import { Dashboard } from "@/components/Dashboard";
import { ServiceCard } from "@/components/ServiceCard";
import { AddServiceDialog } from "@/components/AddServiceDialog";
import { AddVehicleDialog } from "@/components/AddVehicleDialog";
import { VehicleCard } from "@/components/VehicleCard";
import { ServiceCategoryCard } from "@/components/ServiceCategoryCard";
import { TechnicianCard } from "@/components/TechnicianCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings, 
  Calendar, 
  FileText, 
  Shield, 
  Battery, 
  Wrench, 
  Users, 
  Droplet,
  Search,
  User,
  Plus
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import logo from "@/assets/logo.png";
import fireTruck from "@/assets/fire-truck.jpg";
import serviceTools from "@/assets/service-tools.jpg";
import { getCarImage } from "@/lib/carImageMapper";

interface ServiceRecord {
  id: string;
  date: string;
  mileage: number;
  serviceType: string;
  description: string;
  partsChanged: string[];
  cost?: number;
  status?: "completed" | "pending" | "cancelled";
}

interface Vehicle {
  id: string;
  name: string;
  plateNumber: string;
  imageUrl?: string;
}

interface Technician {
  id: string;
  name: string;
  specialty: string;
  avatar?: string;
}

const Index = () => {
  const [currentMileage, setCurrentMileage] = useState(0);
  const [serviceInterval, setServiceInterval] = useState(15000);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [serviceFilter, setServiceFilter] = useState<string | null>(null);
  const [selectedTechnician, setSelectedTechnician] = useState<Technician | null>(null);
  const [userProfileOpen, setUserProfileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("history");
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: "1", name: "Fire Truck", plateNumber: "1234 AED", imageUrl: getCarImage("Fire Truck") },
    { id: "2", name: "Honda Fit", plateNumber: "5678 BCD", imageUrl: getCarImage("Honda Fit") },
    { id: "3", name: "Toyota Corolla", plateNumber: "9012 CDE", imageUrl: getCarImage("Toyota Corolla") },
  ]);
  const [technicians] = useState<Technician[]>([
    { id: "1", name: "Ahmed Hassan", specialty: "Engine Specialist" },
    { id: "2", name: "Ali Ahmed", specialty: "Electrical Systems" },
    { id: "3", name: "Omar Ahmed", specialty: "Brake Systems" },
    { id: "4", name: "Yasser Snouly", specialty: "General Inspection" },
  ]);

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

  const handleAddVehicle = (newVehicle: { name: string; plateNumber: string }) => {
    const vehicle = {
      ...newVehicle,
      id: Date.now().toString(),
      imageUrl: getCarImage(newVehicle.name),
    };
    setVehicles([...vehicles, vehicle]);
    toast.success("Vehicle added successfully!");
  };

  const handleServiceCategoryClick = (category: string) => {
    setServiceFilter(category);
    setActiveTab("history");
    toast.success(`Filtering services by ${category}`);
  };

  const handleTechnicianClick = (technician: Technician) => {
    setSelectedTechnician(technician);
  };

  const handleUserProfileClick = () => {
    setUserProfileOpen(true);
  };

  const filteredServices = serviceFilter
    ? services.filter(s => s.serviceType.toLowerCase().includes(serviceFilter.toLowerCase()))
    : services;

  const lastServiceMileage = services.length > 0 ? services[0].mileage : 0;

  // Select first vehicle by default
  useEffect(() => {
    if (vehicles.length > 0 && !selectedVehicle) {
      setSelectedVehicle(vehicles[0]);
    }
  }, [vehicles, selectedVehicle]);

  return (
    <div className="min-h-screen bg-gradient-light">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="Car Service Tracker" 
              className="h-12 w-12 hover-scale transition-smooth"
            />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Car Service Tracker</h1>
              <p className="text-sm text-muted-foreground">Manage your fleet</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={handleUserProfileClick}>
              <User className="h-5 w-5" />
            </Button>
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon">
                  <Settings className="h-5 w-5" />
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
                <Button onClick={() => setSettingsOpen(false)} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Save Settings
                </Button>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search services, vehicles, or technicians..." 
              className="pl-10 bg-card border-border"
            />
          </div>
        </div>

        {/* Vehicle Selection */}
        {selectedVehicle && (
          <section className="mb-8">
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Current Vehicle</p>
                  <h2 className="text-2xl font-bold text-foreground">{selectedVehicle.name}</h2>
                  <p className="text-primary font-semibold">{selectedVehicle.plateNumber}</p>
                </div>
                <div className="w-32 h-24 bg-accent rounded-lg flex items-center justify-center overflow-hidden">
                  <img 
                    src={fireTruck} 
                    alt={selectedVehicle.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Service Categories */}
        <section className="mb-8">
          <h3 className="text-xl font-bold text-foreground mb-4">Service Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ServiceCategoryCard 
              icon={Battery} 
              title="Battery" 
              subtitle="Maintenance"
              onClick={() => handleServiceCategoryClick("Battery")}
            />
            <ServiceCategoryCard 
              icon={Wrench} 
              title="Maintenance" 
              subtitle="General Service"
              onClick={() => handleServiceCategoryClick("Maintenance")}
            />
            <ServiceCategoryCard 
              icon={Users} 
              title="Technicians" 
              subtitle="Contact Support"
              onClick={() => handleServiceCategoryClick("Technicians")}
            />
            <ServiceCategoryCard 
              icon={Droplet} 
              title="Oil Change" 
              subtitle="Maintenance"
              onClick={() => handleServiceCategoryClick("Oil Change")}
            />
          </div>
        </section>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-3 bg-muted">
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="technicians">Technicians</TabsTrigger>
            <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          </TabsList>
          
          <TabsContent value="history" className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">Service History</h3>
                {serviceFilter && (
                  <p className="text-sm text-muted-foreground">
                    Filtered by: {serviceFilter}{" "}
                    <Button 
                      variant="link" 
                      size="sm" 
                      onClick={() => setServiceFilter(null)}
                      className="h-auto p-0 text-primary"
                    >
                      Clear filter
                    </Button>
                  </p>
                )}
              </div>
              <AddServiceDialog onAddService={handleAddService} />
            </div>
            
            {services.length === 0 ? (
              <div className="bg-card rounded-2xl p-12 text-center shadow-card border border-border">
                <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-foreground text-lg font-semibold mb-2">
                  No service records yet
                </p>
                <p className="text-muted-foreground mb-6">
                  Start tracking your vehicle's maintenance history
                </p>
                <AddServiceDialog onAddService={handleAddService} />
              </div>
            ) : (
              <div className="space-y-3">
                {filteredServices.map((service) => (
                  <div key={service.id} className="bg-card rounded-xl p-4 shadow-card border border-border hover-scale transition-smooth">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{service.serviceType}</h4>
                        <p className="text-sm text-muted-foreground">{service.date}</p>
                      </div>
                      <StatusBadge status={service.status || "completed"} />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{service.description}</p>
                    {service.partsChanged.length > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Parts: {service.partsChanged.join(", ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="technicians" className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-foreground">Available Technicians</h3>
              <Button size="sm" className="bg-primary text-primary-foreground">
                <Plus className="h-4 w-4 mr-2" />
                Add Technician
              </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {technicians.map((tech) => (
                <TechnicianCard 
                  key={tech.id} 
                  {...tech}
                  onClick={() => handleTechnicianClick(tech)}
                />
              ))}
            </div>
            
            {selectedTechnician && (
              <Dialog open={!!selectedTechnician} onOpenChange={() => setSelectedTechnician(null)}>
                <DialogContent className="bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="text-foreground">{selectedTechnician.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div>
                      <Label className="text-muted-foreground">Specialty</Label>
                      <p className="text-foreground font-semibold">{selectedTechnician.specialty}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Contact</Label>
                      <p className="text-foreground">+971 50 123 4567</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Experience</Label>
                      <p className="text-foreground">5+ years</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Available Services</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm">Oil Change</span>
                        <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm">Brake Service</span>
                        <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm">General Repair</span>
                      </div>
                    </div>
                  </div>
                  <Button onClick={() => setSelectedTechnician(null)} className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Close
                  </Button>
                </DialogContent>
              </Dialog>
            )}
          </TabsContent>
          
          <TabsContent value="vehicles" className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-foreground">My Vehicles</h3>
              <AddVehicleDialog onAddVehicle={handleAddVehicle} />
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {vehicles.map((vehicle) => (
                <VehicleCard 
                  key={vehicle.id} 
                  {...vehicle}
                  onClick={() => setSelectedVehicle(vehicle)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Dashboard Stats */}
        <section>
          <Dashboard
            currentMileage={currentMileage}
            lastServiceMileage={lastServiceMileage}
            serviceInterval={serviceInterval}
            totalServices={services.length}
          />
        </section>

        {/* User Profile Dialog */}
        <Dialog open={userProfileOpen} onOpenChange={setUserProfileOpen}>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">User Profile</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
                  <User className="w-10 h-10 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-lg">Fleet Manager</h4>
                  <p className="text-sm text-muted-foreground">manager@carservice.ae</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Company</Label>
                <Input value="Dubai Fire Department" className="bg-input border-border" readOnly />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Total Vehicles</Label>
                <Input value={vehicles.length} className="bg-input border-border" readOnly />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Total Services</Label>
                <Input value={services.length} className="bg-input border-border" readOnly />
              </div>
            </div>
            <Button onClick={() => setUserProfileOpen(false)} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Close
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Index;
