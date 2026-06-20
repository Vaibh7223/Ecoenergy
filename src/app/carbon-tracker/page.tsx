"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Leaf, TrendingDown, Trees } from "lucide-react";

export default function CarbonTrackerPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Carbon Tracker</h1>
        <p className="text-slate-500 mt-2">
          Monitor your environmental impact
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Leaf,
            label: "Current CO₂ Emissions",
            value: "145 kg",
            unit: "this month",
            color: "bg-emerald-50",
          },
          {
            icon: TrendingDown,
            label: "Monthly Reduction",
            value: "22%",
            unit: "vs last month",
            color: "bg-green-50",
          },
          {
            icon: Trees,
            label: "Trees Equivalent",
            value: "7",
            unit: "trees offset",
            color: "bg-emerald-100",
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={stat.color}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
                    <h3 className="text-3xl font-bold text-slate-900 mb-1">
                      {stat.value}
                    </h3>
                    <p className="text-xs text-slate-500">{stat.unit}</p>
                  </div>
                  <Icon className="w-8 h-8 text-green-600 opacity-20" />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Progress Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Carbon Reduction Progress
          </h3>
          <div className="space-y-6">
            {[
              { label: "2024 Goal", value: 82, target: 100 },
              { label: "This Month", value: 22, target: 30 },
              { label: "This Year", value: 45, target: 60 },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <ProgressBar
                  value={item.value}
                  max={item.target}
                  label={`${item.label} (${item.value}/${item.target}%)`}
                />
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Impact Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Emission Breakdown by Appliance
          </h3>
          <div className="space-y-4">
            {[
              { name: "Air Conditioner", emissions: 61, percentage: 42 },
              { name: "Refrigerator", emissions: 26, percentage: 18 },
              { name: "Washing Machine", emissions: 18, percentage: 12 },
              { name: "Water Heater", emissions: 26, percentage: 18 },
              { name: "Other", emissions: 14, percentage: 10 },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    {item.name}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {item.emissions} kg
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Tree Offset Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="flex items-start gap-4">
            <Trees className="w-12 h-12 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Your Tree Offset
              </h3>
              <p className="text-sm text-slate-600 mb-3">
                You've offset approximately <span className="font-semibold text-green-600">7 trees</span> worth of CO₂ this month. An average tree absorbs about 20 kg of CO₂ per year.
              </p>
              <p className="text-xs text-slate-500">
                Keep up the great work! Every reduction counts towards a sustainable future.
              </p>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
