"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import {
  Wind,
  Droplets,
  Zap,
  Cloud,
  Settings,
  AlertCircle,
} from "lucide-react";

interface Appliance {
  id: number;
  name: string;
  status: "active" | "idle" | "warning";
  power: string;
  health: number;
  lastUsed: string;
  consumption: string;
  icon: React.ComponentType<{ className?: string }>;
}

const appliances: Appliance[] = [
  {
    id: 1,
    name: "Air Conditioner",
    status: "active",
    power: "1.8 kWh",
    health: 92,
    lastUsed: "Now",
    consumption: "2,145 kWh/month",
    icon: Wind,
  },
  {
    id: 2,
    name: "Refrigerator",
    status: "active",
    power: "0.7 kWh",
    health: 98,
    lastUsed: "2 mins ago",
    consumption: "504 kWh/month",
    icon: Cloud,
  },
  {
    id: 3,
    name: "Washing Machine",
    status: "idle",
    power: "0.0 kWh",
    health: 95,
    lastUsed: "1 day ago",
    consumption: "45 kWh/month",
    icon: Droplets,
  },
  {
    id: 4,
    name: "Water Heater",
    status: "warning",
    power: "High",
    health: 70,
    lastUsed: "3 hours ago",
    consumption: "850 kWh/month",
    icon: Zap,
  },
];

const statusBadges = {
  active: "success",
  idle: "info",
  warning: "warning",
};

export default function ApplianceMonitorPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Appliance Monitor</h1>
        <p className="text-slate-500 mt-2">
          Real-time monitoring of all connected devices
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Devices", value: "4", color: "bg-blue-50" },
          { label: "Active Now", value: "2", color: "bg-green-50" },
          { label: "Warnings", value: "1", color: "bg-amber-50" },
          { label: "Total Power", value: "2.5 kW", color: "bg-slate-50" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={stat.color}>
              <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">
                {stat.value}
              </h3>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Appliances Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {appliances.map((appliance, i) => {
          const Icon = appliance.icon;

          return (
            <motion.div
              key={appliance.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                {/* Header */}
                <div className="flex items-start justify-between mb-4 pb-4 border-b border-slate-100">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {appliance.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Last used: {appliance.lastUsed}
                      </p>
                    </div>
                  </div>
                  <Badge variant={statusBadges[appliance.status] as any}>
                    {appliance.status.charAt(0).toUpperCase() +
                      appliance.status.slice(1)}
                  </Badge>
                </div>

                {/* Power Status */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-600">
                      Current Power
                    </span>
                    <span className="text-lg font-bold text-green-600">
                      {appliance.power}
                    </span>
                  </div>
                </div>

                {/* Health Score */}
                <div className="mb-4">
                  <ProgressBar
                    value={appliance.health}
                    label="Health Score"
                    className="text-xs"
                  />
                </div>

                {/* Monthly Consumption */}
                <div className="mb-4 p-3 rounded-lg bg-slate-50">
                  <p className="text-xs text-slate-600">Monthly Consumption</p>
                  <p className="text-lg font-bold text-slate-900">
                    {appliance.consumption}
                  </p>
                </div>

                {/* Actions */}
                {appliance.status === "warning" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-amber-700">
                      Performance degradation detected. Schedule maintenance.
                    </p>
                  </motion.div>
                )}

                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-medium transition-colors">
                    View Details
                  </button>
                  <button className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Energy Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Energy Consumption Breakdown
          </h3>
          <div className="space-y-4">
            {[
              {
                name: "Air Conditioner",
                usage: 2145,
                percentage: 56,
              },
              {
                name: "Water Heater",
                usage: 850,
                percentage: 22,
              },
              {
                name: "Refrigerator",
                usage: 504,
                percentage: 13,
              },
              {
                name: "Others",
                usage: 150,
                percentage: 9,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    {item.name}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {item.usage} kWh
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
