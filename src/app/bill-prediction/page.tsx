"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TrendingDown, Target, Upload, Loader } from "lucide-react";
import { useBillAnalyzer } from "@/hooks/useBillAnalyzer";

const defaultForecastData = [
  { month: "Current", amount: 2450 },
  { month: "Next 1M", amount: 2100 },
  { month: "Next 2M", amount: 1950 },
  { month: "Next 3M", amount: 1850 },
  { month: "Next 4M", amount: 1750 },
];

export default function BillPredictionPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    billData,
    analysisData,
    loading,
    analyzing,
    error,
    success,
    uploadProgress,
    uploadBill,
    analyzeWithAI,
  } = useBillAnalyzer();

  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleFileSelect = async (file: File) => {
    try {
      const data = await uploadBill(file);
      if (data?.id) {
        setShowAnalysis(true);
      }
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyzeClick = async () => {
    if (billData?.id) {
      await analyzeWithAI(billData.id);
    }
  };

  const currentBillAmount = billData?.billAmount || 2450;
  const forecastData = [
    { month: "Current", amount: currentBillAmount },
    { month: "Next 1M", amount: currentBillAmount * 0.86 },
    { month: "Next 2M", amount: currentBillAmount * 0.80 },
    { month: "Next 3M", amount: currentBillAmount * 0.75 },
    { month: "Next 4M", amount: currentBillAmount * 0.71 },
  ];

  const monthlyComparisonData = billData?.extracted?.monthlyComparison || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header with Upload */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Bill Prediction</h1>
          <p className="text-slate-500 mt-2">
            AI-powered forecast of your energy bills
          </p>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          title="Upload energy bill image or PDF"
        >
          {loading ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            <Upload className="w-4 h-4" />
          )}
          {loading ? "Analyzing..." : "Upload Bill"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,application/pdf"
          onChange={handleFileInputChange}
          className="hidden"
          aria-label="Upload bill file"
        />
      </div>

      {/* Success/Error Messages */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-50 border border-green-200 rounded-lg"
        >
          <p className="text-green-800 text-sm font-medium">{success}</p>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <p className="text-red-800 text-sm font-medium">{error}</p>
        </motion.div>
      )}

      {/* Upload Progress */}
      {loading && uploadProgress > 0 && uploadProgress < 100 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-2"
        >
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Processing bill...</span>
            <span className="text-slate-900 font-semibold">{uploadProgress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </motion.div>
      )}

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Current Bill",
            value: billData ? `₹${Math.round(billData.billAmount || 0)}` : "₹2,450",
            trend: billData ? "Extracted" : "-12%",
            color: "bg-blue-50",
          },
          {
            label: "Predicted Next Month",
            value: `₹${Math.round(currentBillAmount * 0.86)}`,
            trend: billData ? "Based on history" : "-14%",
            color: "bg-green-50",
          },
          {
            label: "Savings Potential",
            value: `₹${Math.round(currentBillAmount * 0.15)}`,
            trend: billData ? "Est. annual" : "15% reduction",
            color: "bg-emerald-50",
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={stat.color}>
              <p className="text-sm text-slate-600 mb-2">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mb-2">
                {stat.value}
              </h3>
              <p className="text-xs text-green-600">{stat.trend}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Forecast Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            {billData ? "Bill History & Forecast" : "5-Month Bill Forecast"}
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={billData ? [...monthlyComparisonData, ...forecastData].slice(-5) : forecastData}>
              <defs>
                <linearGradient id="colorBill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#22C55E"
                fill="url(#colorBill)"
                name="Bill Amount (₹)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600" />
                AI Insights
              </h3>
              {billData && !analysisData && (
                <button
                  onClick={handleAnalyzeClick}
                  disabled={analyzing}
                  className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  {analyzing ? (
                    <>
                      <Loader className="w-3 h-3 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze"
                  )}
                </button>
              )}
            </div>
            {analysisData ? (
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-slate-700 font-medium mb-1">Bill Explanation</p>
                  <p className="text-sm text-slate-600">{analysisData.billExplanation}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-2">Cost Saving Suggestions</p>
                  <ul className="space-y-2">
                    {analysisData.costSavings.slice(0, 4).map((item, i) => (
                      <li key={i} className="text-sm">
                        <div className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-slate-900">{item.suggestion}</p>
                            <p className="text-xs text-green-600">Save: {item.potentialSavings}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                {analysisData.unusualCharges.length > 0 && (
                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                    <p className="text-sm font-semibold text-yellow-900 mb-2">⚠️ Unusual Charges Detected</p>
                    <ul className="space-y-1">
                      {analysisData.unusualCharges.map((charge, i) => (
                        <li key={i} className="text-xs text-yellow-800">
                          <span className="font-medium">{charge.charge}:</span> {charge.reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <ul className="space-y-3">
                {[
                  "Set AC to 24°C: Save ₹350/month",
                  "Use water heater off-peak: Save ₹200/month",
                  "Enable smart scheduling: Save ₹180/month",
                  "Optimize refrigerator temp: Save ₹120/month",
                ].map((insight, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    {insight}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-green-600" />
              Projection to 2025
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600">Without changes</span>
                  <span className="font-semibold text-slate-900">
                    ₹{Math.round(currentBillAmount * 12)}/year
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full">
                  <div className="h-full bg-red-500 rounded-full" style={{width: "100%"}} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600">With recommendations</span>
                  <span className="font-semibold text-green-600">
                    ₹{Math.round(currentBillAmount * 12 * 0.85)}/year
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full">
                  <div className="h-full bg-green-500 rounded-full" style={{width: "85%"}} />
                </div>
              </div>
              <p className="text-sm text-slate-600 pt-2 border-t">
                Potential annual savings: <span className="font-bold text-green-600">
                  ₹{Math.round(currentBillAmount * 12 * 0.15)}
                </span>
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
