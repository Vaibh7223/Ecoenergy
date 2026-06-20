"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error, onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-center min-h-screen"
    >
      <Card className="w-full max-w-md p-8 bg-red-50 border-2 border-red-200">
        <div className="flex flex-col items-center text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </motion.div>

          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Error Loading Dashboard
            </h3>
            <p className="text-sm text-slate-600 mb-4">{error}</p>
            <p className="text-xs text-slate-500">
              Please try again or contact support if the problem persists.
            </p>
          </div>

          <Button
            onClick={onRetry}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
