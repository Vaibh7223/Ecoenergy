"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { MessageCircle, Send, Lightbulb } from "lucide-react";

interface ConversationMessage {
  id: number;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ConversationMessage[]>([
    {
      id: 1,
      type: "ai",
      content:
        "👋 Hi there! I'm your EcoEnergy AI Assistant. I can help you understand your energy consumption, suggest cost-saving strategies, and answer any questions about your dashboard. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");

  const suggestedQuestions = [
    "How can I reduce my electricity bill?",
    "What's consuming the most energy?",
    "When are peak hours?",
    "Best practices for energy saving",
  ];

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage: ConversationMessage = {
      id: messages.length + 1,
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Great question! Your AC is consuming 42% of your total energy. I recommend setting it to 24°C instead of 22°C, which could save you ₹350/month.",
        "Your peak consumption hours are between 7-9 PM. Try to avoid heavy appliance usage during these hours to save more.",
        "Based on your usage patterns, the best time for laundry is between 2-5 AM when electricity rates are lowest.",
        "Excellent! To maximize savings: 1) Use AC wisely 2) Schedule water heater off-peak 3) Enable smart automation.",
      ];
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      const aiMessage: ConversationMessage = {
        id: messages.length + 2,
        type: "ai",
        content: randomResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 500);

    setInput("");
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <span className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-green-600" />
          </span>
          AI Energy Assistant
        </h1>
        <p className="text-slate-500 mt-2">
          Get personalized energy saving recommendations
        </p>
      </div>

      {/* Chat Area */}
      <Card className="h-96 lg:h-[500px] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 border-b border-slate-200">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-500">Start a conversation...</p>
            </div>
          ) : (
            messages.map((message, i) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg text-sm ${
                    message.type === "user"
                      ? "bg-green-500 text-white rounded-br-none"
                      : "bg-slate-100 text-slate-900 rounded-bl-none"
                  }`}
                >
                  {message.content}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              placeholder="Ask me anything about energy saving..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/30"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSendMessage}
              className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </Card>

      {/* Suggested Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Suggested Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {suggestedQuestions.map((question, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSuggestedQuestion(question)}
                className="px-4 py-3 rounded-lg border border-slate-200 hover:border-green-500 hover:bg-green-50 text-left transition-colors text-sm"
              >
                {question}
              </motion.button>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <h3 className="text-lg font-bold text-slate-900 mb-4">
            Frequently Asked
          </h3>
          <div className="space-y-4">
            {[
              {
                q: "What's the best time to do laundry?",
                a: "2:00 AM - 5:00 AM (off-peak hours)",
              },
              {
                q: "How much can I save?",
                a: "Approximately ₹650-₹800 per month with all recommendations",
              },
              {
                q: "Is the AI learning from my patterns?",
                a: "Yes! The AI continuously learns and improves recommendations",
              },
              {
                q: "Can I set custom automation?",
                a: "Absolutely! Visit Smart Automation to create custom rules",
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="pb-4 border-b border-slate-100 last:border-0"
              >
                <p className="font-medium text-slate-900 mb-1">{faq.q}</p>
                <p className="text-sm text-slate-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
