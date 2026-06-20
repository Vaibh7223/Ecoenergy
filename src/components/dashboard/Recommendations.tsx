"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { ArrowRight, Zap, Wind, Clock } from "lucide-react";

interface RecommendationItem {
  title: string;
  description: string;
  saving: string;
  icon: React.ComponentType<{ className?: string }>;
  difficulty: "easy" | "medium" | "hard";
}

const recommendations: RecommendationItem[] = [
  {
    title: "Switch AC temperature",
    description: "From 22°C to 24°C",
    saving: "₹350/month",
    icon: Wind,
    difficulty: "easy",
  },
  {
    title: "Replace water heater",
    description: "Upgrade to energy-efficient model",
    saving: "₹280/month",
    icon: Zap,
    difficulty: "hard",
  },
  {
    title: "Enable Smart Scheduling",
    description: "Automate appliance timings",
    saving: "₹180/month",
    icon: Clock,
    difficulty: "medium",
  },
];

const difficultyColors = {
  easy: "bg-green-100 text-green-700",
  medium: "bg-amber-100 text-amber-700",
  hard: "bg-red-100 text-red-700",
};

export const Recommendations = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">
          Smart Recommendations
        </h3>
        <p className="text-sm text-slate-500">
          Personalized suggestions to maximize your savings
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon;

          return (
            <motion.div
              key={rec.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Card className="h-full flex flex-col cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      difficultyColors[rec.difficulty]
                    }`}
                  >
                    {rec.difficulty.charAt(0).toUpperCase() +
                      rec.difficulty.slice(1)}
                  </span>
                </div>

                <h4 className="font-semibold text-slate-900 mb-1">
                  {rec.title}
                </h4>
                <p className="text-sm text-slate-500 mb-4 flex-1">
                  {rec.description}
                </p>

                <div className="flex items-end justify-between pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Potential Save</p>
                    <p className="text-lg font-bold text-green-600">
                      {rec.saving}
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="p-2 rounded-lg bg-slate-100 group-hover:bg-slate-200 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 text-slate-600" />
                  </motion.button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
