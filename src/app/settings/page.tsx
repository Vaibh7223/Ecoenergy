"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  Settings,
  Bell,
  Moon,
  User,
  Lock,
  Eye,
  LogOut,
  HelpCircle,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 max-w-2xl"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-2">Manage your account and preferences</p>
      </div>

      {/* Account Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-xl">
              JD
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">John Doe</h3>
              <p className="text-sm text-slate-500">john.doe@email.com</p>
            </div>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
          </div>

          <div className="space-y-4">
            {[
              { label: "Email", value: "john.doe@email.com" },
              { label: "Phone", value: "+91 98765 43210" },
              { label: "Location", value: "Mumbai, India" },
              { label: "Joined", value: "January 2024" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0"
              >
                <span className="text-sm text-slate-600">{item.label}</span>
                <span className="text-sm font-medium text-slate-900">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Notification Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-green-600" />
            Notifications
          </h3>
          <div className="space-y-4">
            {[
              {
                title: "High Consumption Alerts",
                desc: "Get notified when usage spikes",
              },
              {
                title: "Savings Recommendations",
                desc: "Weekly tips to reduce your bill",
              },
              {
                title: "Bill Reminders",
                desc: "Payment due notifications",
              },
              {
                title: "Maintenance Alerts",
                desc: "Device health warnings",
              },
            ].map((notif, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50"
              >
                <div>
                  <p className="font-medium text-slate-900">{notif.title}</p>
                  <p className="text-xs text-slate-500">{notif.desc}</p>
                </div>
                <div className="w-12 h-6 rounded-full bg-green-500 flex items-center cursor-pointer">
                  <div className="w-5 h-5 bg-white rounded-full ml-auto mr-0.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Display Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-green-600" />
            Display
          </h3>
          <div className="space-y-4">
            {[
              {
                title: "Dark Mode",
                desc: "Use dark theme for the dashboard",
                enabled: false,
              },
              {
                title: "Compact View",
                desc: "Reduce spacing and padding",
                enabled: false,
              },
              {
                title: "Energy Units",
                desc: "Show in kWh (default)",
                enabled: true,
              },
            ].map((setting, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50"
              >
                <div>
                  <p className="font-medium text-slate-900">{setting.title}</p>
                  <p className="text-xs text-slate-500">{setting.desc}</p>
                </div>
                <div
                  className={`w-12 h-6 rounded-full flex items-center cursor-pointer transition-colors ${
                    setting.enabled ? "bg-green-500" : "bg-slate-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full transition-all ${
                      setting.enabled ? "ml-auto mr-0.5" : "ml-0.5"
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-green-600" />
            Security
          </h3>
          <div className="space-y-3">
            <Button variant="secondary" className="w-full justify-start">
              Change Password
            </Button>
            <Button variant="secondary" className="w-full justify-start">
              Two-Factor Authentication
            </Button>
            <Button variant="secondary" className="w-full justify-start">
              Active Sessions
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Help & Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-green-600" />
            Help & Support
          </h3>
          <div className="space-y-3">
            <button className="w-full px-4 py-2 text-left rounded-lg hover:bg-slate-50 transition-colors">
              <p className="font-medium text-slate-900">Documentation</p>
              <p className="text-xs text-slate-500">Learn how to use EcoEnergy</p>
            </button>
            <button className="w-full px-4 py-2 text-left rounded-lg hover:bg-slate-50 transition-colors border-t border-slate-100 pt-3">
              <p className="font-medium text-slate-900">Contact Support</p>
              <p className="text-xs text-slate-500">Get help from our team</p>
            </button>
            <button className="w-full px-4 py-2 text-left rounded-lg hover:bg-slate-50 transition-colors border-t border-slate-100 pt-3">
              <p className="font-medium text-slate-900">Report Bug</p>
              <p className="text-xs text-slate-500">Help us improve</p>
            </button>
          </div>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="bg-red-50 border-red-200">
          <h3 className="text-lg font-bold text-red-900 mb-4">Danger Zone</h3>
          <div className="space-y-2">
            <Button variant="ghost" className="w-full justify-start">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
            <Button variant="danger" className="w-full justify-start">
              Delete Account
            </Button>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
