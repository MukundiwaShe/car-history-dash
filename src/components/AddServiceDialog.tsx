import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AddServiceDialogProps {
  onAddService: (service: {
    date: string;
    mileage: number;
    serviceType: string;
    description: string;
    partsChanged: string[];
    cost?: number;
    status?: "completed" | "pending" | "cancelled";
  }) => void;
}

const serviceTypes = [
  "Regular Service",
  "Oil Change",
  "Tire Rotation",
  "Brake Service",
  "Engine Repair",
  "Transmission Service",
  "Battery Replacement",
  "Other",
];

export const AddServiceDialog = ({ onAddService }: AddServiceDialogProps) => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [mileage, setMileage] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [description, setDescription] = useState("");
  const [cost, setCost] = useState("");
  const [status, setStatus] = useState<"completed" | "pending" | "cancelled">("completed");
  const [partsChanged, setPartsChanged] = useState<string[]>([]);
  const [currentPart, setCurrentPart] = useState("");

  const handleAddPart = () => {
    if (currentPart.trim() && !partsChanged.includes(currentPart.trim())) {
      setPartsChanged([...partsChanged, currentPart.trim()]);
      setCurrentPart("");
    }
  };

  const handleRemovePart = (partToRemove: string) => {
    setPartsChanged(partsChanged.filter((part) => part !== partToRemove));
  };

  const handleSubmit = () => {
    if (!date || !mileage || !serviceType || !description) {
      return;
    }

    onAddService({
      date,
      mileage: parseInt(mileage),
      serviceType,
      description,
      partsChanged,
      cost: cost ? parseFloat(cost) : undefined,
      status,
    });

    // Reset form
    setDate("");
    setMileage("");
    setServiceType("");
    setDescription("");
    setCost("");
    setStatus("completed");
    setPartsChanged([]);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow transition-smooth hover:scale-105">
          <Plus className="h-5 w-5 mr-2" />
          Add Service Record
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-foreground text-xl">Add Service Record</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="date" className="text-foreground">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="mileage" className="text-foreground">Mileage (km)</Label>
            <Input
              id="mileage"
              type="number"
              placeholder="e.g., 15000"
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="serviceType" className="text-foreground">Service Type</Label>
            <Select value={serviceType} onValueChange={setServiceType}>
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {serviceTypes.map((type) => (
                  <SelectItem key={type} value={type} className="text-foreground">
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the work done..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-input border-border text-foreground min-h-[100px]"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="parts" className="text-foreground">Parts Changed</Label>
            <div className="flex gap-2">
              <Input
                id="parts"
                placeholder="Add a part..."
                value={currentPart}
                onChange={(e) => setCurrentPart(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddPart()}
                className="bg-input border-border text-foreground"
              />
              <Button type="button" onClick={handleAddPart} size="icon" variant="secondary">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {partsChanged.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {partsChanged.map((part) => (
                  <Badge key={part} variant="secondary" className="bg-secondary text-secondary-foreground">
                    {part}
                    <button
                      onClick={() => handleRemovePart(part)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cost" className="text-foreground">Cost (optional)</Label>
            <Input
              id="cost"
              type="number"
              step="0.01"
              placeholder="e.g., 150.00"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="bg-input border-border text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status" className="text-foreground">Status</Label>
            <Select value={status} onValueChange={(value: "completed" | "pending" | "cancelled") => setStatus(value)}>
              <SelectTrigger className="bg-input border-border text-foreground">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="completed" className="text-foreground">Completed</SelectItem>
                <SelectItem value="pending" className="text-foreground">Pending</SelectItem>
                <SelectItem value="cancelled" className="text-foreground">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Add Record
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
