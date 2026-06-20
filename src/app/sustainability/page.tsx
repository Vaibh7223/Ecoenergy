"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Award, Target, Zap } from "lucide-react";

const scoreData = [
  { name: "Energy Efficiency", value: 85, color: "#22C55E" },
  { name: "Carbon Impact", value: 78, color: "#10B981" },
  { name: "Renewable Usage", value: 65, color: "#06B6D4" },
];

const categories = [
  {
    name: "Energy Efficiency",
    score: 85,
    description: "Your overall energy usage patterns",
  },
  {
    name: "Carbon Impact",
    score: 78,
    description: "Environmental footprint reduction",
  },
  {
    name: "Renewable Usage",
    score: 65,
    description: "Solar energy utilization",
  },
  {
    name: "Smart Usage",
    score: 80,
    description: "Automation and optimization",
  },
];

export default function SustainabilityPage() {
  const overallScore = Math.round(
    (85 + 78 + 65 + 80) / 4
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Sustainability Score
        </h1>
        <p className="text-slate-500 mt-2">
          Track your environmental responsibility
        </p>
      </div>

      {/* Main Score Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Score Circle */}
            <div className="flex flex-col items-center">
              <div className="relative w-48 h-48 rounded-full bg-white shadow-lg flex items-center justify-center border-8 border-green-500">
                <div className="text-center">
                  <div className="text-6xl font-bold text-green-600">
                    {overallScore}
                  </div>
                  <div className="text-sm text-slate-600 mt-2">/100</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-4 font-medium">
                Excellent Sustainability
              </p>
            </div>

            {/* Stats */}
            <div className="flex-1 space-y-4">
              {[
                {
                  icon: Award,
                  label: "Current Tier",
                  value: "Gold",
                  desc: "Top 15% performers",
                },
                {
                  icon: Target,
                  label: "Next Milestone",
                  value: "Platinum",
                  desc: "Score 90+ to unlock",
                },
                {
                  icon: Zap,
                  label: "Monthly Progress",
                  value: "+12 pts",
                  desc: "Great improvement!",
                },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <Icon className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-slate-600">{stat.label}</p>
                      <p className="font-semibold text-slate-900">
                        {stat.value}
                      </p>
                      <p className="text-xs text-slate-500">{stat.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Category Scores */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-6">
            Category Breakdown
          </h3>
          <div className="space-y-6">
            {categories.map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-slate-900">
                      {category.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {category.description}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-green-600">
                    {category.score}
                  </span>
                </div>
                <ProgressBar
                  value={category.score}
                  max={100}
                  showPercentage={false}
                  className="mb-4"
                />
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Score Distribution Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Score Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={scoreData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {scoreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Recent Achievements 🏆
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "🌱 First 100kg CO₂ Saved",
              "⚡ Energy Efficiency Expert",
              "🌍 Carbon Conscious",
              "📈 Consistency Champion",
            ].map((achievement, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="px-4 py-3 rounded-lg bg-gradient-to-r from-green-100 to-emerald-100 border border-green-200"
              >
                <p className="font-medium text-green-900">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
