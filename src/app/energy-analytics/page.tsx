"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Download, TrendingDown } from "lucide-react";

const monthlyData = [
  { month: "Jan", usage: 285, saving: 45 },
  { month: "Feb", usage: 295, saving: 55 },
  { month: "Mar", usage: 245, saving: 75 },
  { month: "Apr", usage: 325, saving: 65 },
  { month: "May", usage: 265, saving: 85 },
  { month: "Jun", usage: 215, saving: 95 },
];

export default function EnergyAnalyticsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Energy Analytics</h1>
          <p className="text-slate-500 mt-2">
            Detailed insights into your energy consumption patterns
          </p>
        </div>
        <Button variant="primary" className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Usage", value: "1,245 kWh", change: "-12%" },
          { label: "Peak Hour", value: "3.2 kWh", change: "9:00 PM" },
          { label: "Avg. Daily", value: "41.5 kWh", change: "-8%" },
          { label: "Cost", value: "₹9,840", change: "-18%" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {stat.value}
              </h3>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" />
                {stat.change}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Usage Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Monthly Usage Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="usage"
                  stroke="#22C55E"
                  strokeWidth={2}
                  name="Energy Usage (kWh)"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Monthly Savings Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Monthly Savings
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="saving"
                  fill="#22C55E"
                  name="Savings (₹)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Key Insights
          </h3>
          <ul className="space-y-3">
            {[
              "Your peak energy usage is between 8 PM and 10 PM",
              "AC consumes 42% of your total energy",
              "You've reduced consumption by 18% compared to last month",
              "Best time for laundry: 2 AM - 4 AM (off-peak hours)",
            ].map((insight, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                <span className="text-slate-600">{insight}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </motion.div>
  );
}
