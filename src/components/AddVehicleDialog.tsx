import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface AddVehicleDialogProps {
  onAddVehicle: (vehicle: { name: string; plateNumber: string }) => void;
}

export const AddVehicleDialog = ({ onAddVehicle }: AddVehicleDialogProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [plateNumber, setPlateNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && plateNumber) {
      onAddVehicle({ name, plateNumber });
      setName("");
      setPlateNumber("");
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-primary text-primary-foreground">
          <Plus className="h-4 w-4 mr-2" />
          Add Vehicle
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add New Vehicle</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="vehicleName" className="text-foreground">
              Vehicle Name
            </Label>
            <Input
              id="vehicleName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Fire Truck"
              required
              className="bg-input border-border text-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plateNumber" className="text-foreground">
              Plate Number
            </Label>
            <Input
              id="plateNumber"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              placeholder="e.g., 1234 AED"
              required
              className="bg-input border-border text-foreground"
            />
          </div>
          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Add Vehicle
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
