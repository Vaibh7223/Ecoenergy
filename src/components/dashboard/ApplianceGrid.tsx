"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Cloud, Wind, Droplets, Zap, Microwave, UtensilsCrossed } from "lucide-react";

interface Appliance {
  id: string;
  name: string;
  status: string;
  power: number;
  usage: number;
  efficiency: number;
}

interface ApplianceGridProps {
  appliances?: Appliance[];
}

const defaultAppliances: Appliance[] = [
  {
    id: "1",
    name: "Air Conditioner",
    status: "active",
    power: 1500,
    usage: 45.2,
    efficiency: 92,
  },
  {
    id: "2",
    name: "Refrigerator",
    status: "active",
    power: 150,
    usage: 28.5,
    efficiency: 98,
  },
  {
    id: "3",
    name: "Washing Machine",
    status: "inactive",
    power: 2000,
    usage: 8.7,
    efficiency: 95,
  },
  {
    id: "4",
    name: "Water Heater",
    status: "standby",
    power: 4500,
    usage: 12.3,
    efficiency: 70,
  },
];

const getIconForAppliance = (name: string) => {
  const nameUpper = name.toUpperCase();
  if (nameUpper.includes("AIR") || nameUpper.includes("CONDITIONER"))
    return Cloud;
  if (nameUpper.includes("REFRIGERATOR")) return Wind;
  if (nameUpper.includes("WASHING")) return Droplets;
  if (nameUpper.includes("WATER") || nameUpper.includes("HEATER")) return Zap;
  if (nameUpper.includes("MICROWAVE")) return Microwave;
  if (nameUpper.includes("DISHWASHER")) return UtensilsCrossed;
  return Zap;
};

const getStatusBadgeVariant = (status: string) => {
  const statusLower = status.toLowerCase();
  if (statusLower === "active") return "success";
  if (statusLower === "standby" || statusLower === "idle") return "info";
  if (statusLower === "warning") return "warning";
  return "info";
};

export const ApplianceGrid: React.FC<ApplianceGridProps> = ({
  appliances = defaultAppliances,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">
          Appliance Monitoring
        </h3>
        <p className="text-sm text-slate-500">
          Real-time status and health of your smart devices
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {appliances.map((appliance, index) => {
          const Icon = getIconForAppliance(appliance.name);
          const statusLabel =
            appliance.status.charAt(0).toUpperCase() +
            appliance.status.slice(1);

          return (
            <motion.div
              key={appliance.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <Badge variant={getStatusBadgeVariant(appliance.status) as any}>
                    {statusLabel}
                  </Badge>
                </div>

                <h4 className="font-semibold text-slate-900 mb-1">
                  {appliance.name}
                </h4>
                <p className="text-2xl font-bold text-green-600 mb-3">
                  {Math.round(appliance.power)}W
                </p>

                <div className="space-y-3">
                  <ProgressBar
                    value={appliance.efficiency}
                    label="Efficiency"
                    className="text-xs"
                  />
                  <div className="text-xs text-slate-600">
                    <p>Usage: {appliance.usage.toFixed(1)} kWh</p>
                  </div>
                  <button className="w-full px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-medium transition-colors">
                    View Details
                  </button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
