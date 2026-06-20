"use client";

import { motion } from "framer-motion";
import { KPICard } from "@/components/dashboard/KPICard";
import { EnergyChart } from "@/components/dashboard/EnergyChart";
import { ApplianceGrid } from "@/components/dashboard/ApplianceGrid";
import { AIAssistant } from "@/components/dashboard/AIAssistant";
import { Recommendations } from "@/components/dashboard/Recommendations";
import { LoadingState } from "@/components/dashboard/LoadingState";
import { ErrorState } from "@/components/dashboard/ErrorState";
import { useDashboardData } from "@/hooks/useDashboardData";
import { TrendingDown, TrendingUp, Leaf, Zap } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export default function DashboardPage() {
  const { data, loading, error, refetch } = useDashboardData();

  if (loading) {
    return <LoadingState />;
  }

  if (error || !data) {
    return <ErrorState error={error || "Failed to load dashboard"} onRetry={refetch} />;
  }

  const { metrics, charts } = data;

  const kpiData = [
    {
      title: "Current Energy Usage",
      value: `${Math.round(metrics.energyConsumption)} kWh`,
      trend: -12,
      icon: Zap,
      color: "green" as const,
    },
    {
      title: "Estimated Bill",
      value: `₹${Math.round(metrics.monthlyCost).toLocaleString('en-IN')}`,
      trend: -18,
      icon: TrendingDown,
      color: "blue" as const,
    },
    {
      title: "Carbon Footprint",
      value: `${Math.round(metrics.carbonEmission)} kg CO₂`,
      trend: -22,
      icon: Leaf,
      color: "emerald" as const,
    },
    {
      title: "Renewable Energy",
      value: `${Math.round(metrics.renewablePercentage)}%`,
      trend: 15,
      icon: TrendingUp,
      color: "green" as const,
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <KPICard {...kpi} />
          </motion.div>
        ))}
      </div>

      {/* Energy Analytics Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <EnergyChart data={charts.daily} />
      </motion.div>

      {/* Appliance Monitoring Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <ApplianceGrid appliances={data.appliances} />
      </motion.div>

      {/* Recommendations Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Recommendations />
      </motion.div>

      {/* AI Assistant */}
      <AIAssistant />
    </motion.div>
  );
}
