"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Zap, Clock, Power } from "lucide-react";

interface AutomationRule {
  id: number;
  title: string;
  description: string;
  schedule: string;
  status: "active" | "inactive";
  savings: string;
  icon: React.ComponentType<{ className?: string }>;
}

const rules: AutomationRule[] = [
  {
    id: 1,
    title: "AC Auto-Off",
    description: "Turn OFF AC if room empty for 20 minutes",
    schedule: "Always",
    status: "active",
    savings: "₹350/month",
    icon: Zap,
  },
  {
    id: 2,
    title: "Night Lights",
    description: "Turn OFF lights automatically after midnight",
    schedule: "Daily 12:00 AM - 6:00 AM",
    status: "active",
    savings: "₹120/month",
    icon: Power,
  },
  {
    id: 3,
    title: "Water Heater Schedule",
    description: "Water heater ON: 6:00 AM - 8:00 AM",
    schedule: "Daily 6:00 AM - 8:00 AM",
    status: "active",
    savings: "₹200/month",
    icon: Clock,
  },
  {
    id: 4,
    title: "Washing Machine",
    description: "Schedule laundry during off-peak hours",
    schedule: "2:00 AM - 5:00 AM",
    status: "inactive",
    savings: "₹180/month",
    icon: Zap,
  },
];

export default function SmartAutomationPage() {
  const [automationRules, setAutomationRules] = useState(rules);

  const toggleRule = (id: number) => {
    setAutomationRules((prev) =>
      prev.map((rule) =>
        rule.id === id
          ? { ...rule, status: rule.status === "active" ? "inactive" : "active" }
          : rule
      )
    );
  };

  const totalMonthlySavings = automationRules
    .filter((r) => r.status === "active")
    .reduce((acc, rule) => {
      const amount = parseInt(rule.savings);
      return acc + amount;
    }, 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Smart Automation</h1>
        <p className="text-slate-500 mt-2">
          Create and manage automation rules
        </p>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[
          {
            label: "Active Rules",
            value: automationRules.filter((r) => r.status === "active").length,
          },
          { label: "Monthly Savings", value: `₹${totalMonthlySavings}` },
          { label: "Annual Savings", value: `₹${totalMonthlySavings * 12}` },
        ].map((stat, i) => (
          <Card key={i}>
            <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
            <h3 className="text-3xl font-bold text-slate-900">
              {stat.value}
            </h3>
          </Card>
        ))}
      </motion.div>

      {/* Rules List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Automation Rules
          </h3>
          <div className="space-y-4">
            {automationRules.map((rule, i) => {
              const Icon = rule.icon;

              return (
                <motion.div
                  key={rule.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start justify-between p-4 rounded-lg border border-slate-200 hover:border-green-300 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-slate-900">
                          {rule.title}
                        </h4>
                        <Badge variant="success">+{rule.savings}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        {rule.description}
                      </p>
                      <p className="text-xs text-slate-500">
                        Schedule: {rule.schedule}
                      </p>
                    </div>
                  </div>

                  {/* Toggle Switch */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleRule(rule.id)}
                    className={`ml-4 w-12 h-6 rounded-full flex items-center transition-colors flex-shrink-0 ${
                      rule.status === "active"
                        ? "bg-green-500"
                        : "bg-slate-300"
                    }`}
                  >
                    <motion.div
                      animate={{
                        x:
                          rule.status === "active"
                            ? "1.5rem"
                            : "0.25rem",
                      }}
                      className="w-5 h-5 bg-white rounded-full"
                    />
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Add New Rule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Create New Automation Rule
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Rule name (e.g., AC Auto-Off)"
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-green-500"
            />
            <input
              type="text"
              placeholder="Description"
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-green-500"
            />
            <select className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-green-500">
              <option>Select device</option>
              <option>AC Unit</option>
              <option>Refrigerator</option>
              <option>Water Heater</option>
              <option>Washing Machine</option>
            </select>
            <input
              type="time"
              className="px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-green-500"
            />
          </div>
          <button className="mt-4 w-full px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors">
            + Create Rule
          </button>
        </Card>
      </motion.div>
    </motion.div>
  );
}
