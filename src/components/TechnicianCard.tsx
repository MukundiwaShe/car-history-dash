import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";

interface TechnicianCardProps {
  name: string;
  specialty: string;
  avatar?: string;
  onClick?: () => void;
}

export const TechnicianCard = ({ name, specialty, avatar, onClick }: TechnicianCardProps) => {
  const initials = name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card 
      className="p-4 cursor-pointer hover-scale transition-smooth shadow-card border-border"
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback className="bg-accent text-accent-foreground">
            {avatar ? initials : <User className="w-6 h-6" />}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">{specialty}</p>
        </div>
      </div>
    </Card>
  );
};
