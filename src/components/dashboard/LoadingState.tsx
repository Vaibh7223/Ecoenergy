"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

export const LoadingState = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* KPI Cards Loading */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <motion.div
            key={index}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Card className="h-40 bg-gradient-to-br from-slate-100 to-slate-50" />
          </motion.div>
        ))}
      </div>

      {/* Chart Loading */}
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <Card className="h-96 bg-gradient-to-br from-slate-100 to-slate-50" />
      </motion.div>

      {/* Appliance Grid Loading */}
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <Card className="h-80 bg-gradient-to-br from-slate-100 to-slate-50" />
      </motion.div>
    </motion.div>
  );
};
