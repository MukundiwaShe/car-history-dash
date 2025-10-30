import fireTruck from "@/assets/fire-truck.jpg";
import hondaFit from "@/assets/honda-fit.jpg";
import toyotaCorolla from "@/assets/toyota-corolla.jpg";
import fordTruck from "@/assets/ford-truck.jpg";
import nissanAltima from "@/assets/nissan-altima.jpg";
import chevroletSilverado from "@/assets/chevrolet-silverado.jpg";
import bmw3Series from "@/assets/bmw-3series.jpg";
import heroCar from "@/assets/hero-car.jpg";

export const getCarImage = (carName: string): string => {
  const name = carName.toLowerCase();
  
  // Fire trucks
  if (name.includes("fire truck") || name.includes("firetruck")) {
    return fireTruck;
  }
  
  // Honda models
  if (name.includes("honda fit") || name.includes("fit")) {
    return hondaFit;
  }
  
  // Toyota models
  if (name.includes("toyota") || name.includes("corolla")) {
    return toyotaCorolla;
  }
  
  // Ford models
  if (name.includes("ford") || name.includes("f-150") || name.includes("f150")) {
    return fordTruck;
  }
  
  // Nissan models
  if (name.includes("nissan") || name.includes("altima")) {
    return nissanAltima;
  }
  
  // Chevrolet models
  if (name.includes("chevrolet") || name.includes("silverado") || name.includes("chevy")) {
    return chevroletSilverado;
  }
  
  // BMW models
  if (name.includes("bmw") || name.includes("3 series") || name.includes("3series")) {
    return bmw3Series;
  }
  
  // Generic types
  if (name.includes("truck") || name.includes("pickup")) {
    return fordTruck;
  }
  
  if (name.includes("sedan")) {
    return toyotaCorolla;
  }
  
  if (name.includes("suv")) {
    return heroCar;
  }
  
  // Default fallback
  return heroCar;
};
