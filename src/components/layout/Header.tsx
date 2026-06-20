"use client";

import { motion } from "framer-motion";
import { Search, Bell, User } from "lucide-react";

export const Header = () => {
  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white border-b border-slate-200 px-4 lg:px-8 py-4"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Welcome & Search */}
        <div className="flex items-center gap-4 flex-1">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Welcome Back, John! 👋
            </h2>
            <p className="text-sm text-slate-500">
              Here's your energy dashboard for today
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-full text-slate-900 placeholder-slate-400"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </motion.button>

          {/* User Avatar */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold"
          >
            <User className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};
