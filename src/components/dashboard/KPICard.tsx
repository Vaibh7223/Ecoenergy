"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

interface KPICardProps {
  title: string;
  value: string;
  trend: number;
  icon: React.ComponentType<{ className?: string }>;
  color: "green" | "blue" | "emerald" | "red";
}

const colorVariants = {
  green: "from-green-50 to-green-100/50",
  blue: "from-blue-50 to-blue-100/50",
  emerald: "from-emerald-50 to-emerald-100/50",
  red: "from-red-50 to-red-100/50",
};

const iconColorVariants = {
  green: "text-green-600",
  blue: "text-blue-600",
  emerald: "text-emerald-600",
  red: "text-red-600",
};

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  trend,
  icon: Icon,
  color,
}) => {
  const isPositive = trend > 0;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    >
      <Card className={`bg-gradient-to-br ${colorVariants[color]} group`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-600 mb-2">{title}</p>
            <div className="mb-4">
              <h3 className="text-3xl font-bold text-slate-900 mb-2">
                {value}
              </h3>
              <div
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold",
                  isPositive
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                )}
              >
                <span>{isPositive ? "↑" : "↓"}</span>
                <span>{Math.abs(trend)}%</span>
              </div>
            </div>
          </div>
          <div
            className={cn(
              "w-12 h-12 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110",
              `bg-${color}-100`
            )}
          >
            <Icon className={cn("w-6 h-6", iconColorVariants[color])} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
