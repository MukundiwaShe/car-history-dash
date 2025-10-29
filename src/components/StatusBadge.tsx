import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "completed" | "pending" | "cancelled";
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case "completed":
        return { label: "Completed", className: "bg-success text-white" };
      case "pending":
        return { label: "Pending", className: "bg-warning text-white" };
      case "cancelled":
        return { label: "Cancelled", className: "bg-destructive text-white" };
    }
  };

  const config = getStatusConfig();

  return (
    <Badge className={config.className}>
      {config.label}
    </Badge>
  );
};
