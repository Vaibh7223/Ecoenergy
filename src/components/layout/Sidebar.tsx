"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BarChart3,
  MessageSquare,
  TrendingUp,
  Power,
  Zap,
  Leaf,
  Target,
  Settings,
  Upload,
} from "lucide-react";
import { cn } from "@/utils/cn";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Energy Analytics", href: "/energy-analytics", icon: BarChart3 },
  { name: "Upload Center", href: "/upload-center", icon: Upload },
  { name: "AI Assistant", href: "/ai-assistant", icon: MessageSquare },
  { name: "Bill Prediction", href: "/bill-prediction", icon: TrendingUp },
  { name: "Appliance Monitor", href: "/appliance-monitor", icon: Power },
  { name: "Smart Automation", href: "/smart-automation", icon: Zap },
  { name: "Carbon Tracker", href: "/carbon-tracker", icon: Leaf },
  { name: "Sustainability", href: "/sustainability", icon: Target },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -256 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="hidden lg:flex w-64 bg-slate-900 text-white flex-col border-r border-slate-800"
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center group-hover:bg-green-600 transition-colors">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white">EcoEnergy</h1>
            <p className="text-xs text-slate-400">Smart Energy</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {navigation.map((item, index) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute right-0 w-1 h-8 bg-white rounded-l-md"
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="px-4 py-3 rounded-lg bg-slate-800/50">
          <p className="text-xs text-slate-400">Logged in as</p>
          <p className="text-sm font-medium text-white mt-1">John Doe</p>
        </div>
      </div>
    </motion.aside>
  );
};
