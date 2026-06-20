"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card } from "@/components/ui/Card";

interface EnergyChartProps {
  data?: Array<{
    date: string;
    usage: number;
    avg: number;
  }>;
}

const defaultData = [
  { date: "1", usage: 285, avg: 280 },
  { date: "2", usage: 305, avg: 290 },
  { date: "3", usage: 245, avg: 275 },
  { date: "4", usage: 325, avg: 295 },
  { date: "5", usage: 265, avg: 285 },
  { date: "6", usage: 195, avg: 270 },
  { date: "7", usage: 225, avg: 260 },
  { date: "8", usage: 275, avg: 275 },
  { date: "9", usage: 245, avg: 270 },
  { date: "10", usage: 295, avg: 280 },
  { date: "11", usage: 315, avg: 290 },
  { date: "12", usage: 275, avg: 285 },
  { date: "13", usage: 255, avg: 280 },
  { date: "14", usage: 285, avg: 285 },
  { date: "15", usage: 305, avg: 290 },
  { date: "16", usage: 325, avg: 300 },
  { date: "17", usage: 265, avg: 295 },
  { date: "18", usage: 235, avg: 285 },
  { date: "19", usage: 215, avg: 275 },
  { date: "20", usage: 245, avg: 270 },
  { date: "21", usage: 275, avg: 275 },
  { date: "22", usage: 295, avg: 280 },
  { date: "23", usage: 315, avg: 290 },
  { date: "24", usage: 335, avg: 300 },
  { date: "25", usage: 285, avg: 295 },
  { date: "26", usage: 265, avg: 290 },
  { date: "27", usage: 245, avg: 285 },
  { date: "28", usage: 225, avg: 275 },
  { date: "29", usage: 205, avg: 265 },
  { date: "30", usage: 225, avg: 260 },
];

const CustomTooltip = (props: any) => {
  const { active, payload } = props;
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-3 border border-slate-200">
        <p className="text-sm font-semibold text-slate-900">
          {payload[0].payload.date}
        </p>
        <p className="text-xs text-slate-600">
          Usage: <span className="font-semibold text-green-600">{payload[0].value} kWh</span>
        </p>
        <p className="text-xs text-slate-600">
          Average: <span className="font-semibold text-slate-600">{payload[1].value} kWh</span>
        </p>
      </div>
    );
  }
  return null;
};

export const EnergyChart: React.FC<EnergyChartProps> = ({ data }) => {
  const chartData = data || defaultData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card>
        <div className="mb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Energy Consumption
          </h3>
          <p className="text-sm text-slate-500">
            Daily electricity usage for the last 30 days
          </p>
        </div>

        <div className="w-full h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#94A3B8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="date"
                stroke="#64748B"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#64748B" style={{ fontSize: "12px" }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#22C55E"
                strokeWidth={3}
                dot={false}
                fillOpacity={1}
                fill="url(#colorUsage)"
                name="Your Usage"
                isAnimationActive
              />
              <Line
                type="monotone"
                dataKey="avg"
                stroke="#94A3B8"
                strokeWidth={2}
                dot={false}
                fill="url(#colorAvg)"
                name="30-Day Average"
                isAnimationActive
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  );
};
