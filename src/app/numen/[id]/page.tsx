"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SigilAvatar } from "@/components/custom/sigil-avatar";
import { StatPlasma } from "@/components/custom/stat-plasma";
import { LogStream } from "@/components/custom/log-stream";

const tabs = ["Overview", "Strategy", "Activity", "Performance"];

const mockAgent = {
  name: "Aethon",
  seed: "aethon-seed-123",
  status: "awake" as const,
  pnl: 12.45,
  winRate: 67.3,
  actions: 234,
  uptime: "99.2%",
};

const mockLogs = [
  {
    id: "1",
    numenName: "Aethon",
    kind: "trade" as const,
    message: "Executed swap: 50 SOL → 6,234.50 USDC",
    timestamp: new Date(Date.now() - 120000),
    txSig: "5KJp9...xY2mN",
  },
  {
    id: "2",
    numenName: "Aethon",
    kind: "decision" as const,
    message: "Market sentiment analysis: bullish divergence detected",
    timestamp: new Date(Date.now() - 600000),
  },
];

export default function NumenDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const [activeTab, setActiveTab] = React.useState("Overview");

  return (
    <main className="min-h-screen bg-void-900">
      {/* Header */}
      <div className="border-b border-line/50 bg-void-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <SigilAvatar
              seed={mockAgent.seed}
              size="lg"
              status={mockAgent.status}
            />
            <div className="flex-1">
              <div className="flex items-center gap-4">
                <h1 className="font-display text-3xl tracking-wider text-text-hi">
                  {mockAgent.name}
                </h1>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    mockAgent.status === "awake"
                      ? "bg-success/20 text-success"
                      : "bg-text-low/20 text-text-low"
                  }`}
                >
                  {mockAgent.status === "awake" ? "Awake" : "Silence"}
                </span>
              </div>
              <p className="text-text-mid mt-1">
                ID: {id} • Created 2 days ago
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                {mockAgent.status === "awake" ? "Silence" : "Awaken"}
              </Button>
              <Button variant="gold">Tithe</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-line">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium transition-colors relative ${
                activeTab === tab
                  ? "text-text-hi"
                  : "text-text-mid hover:text-text-hi"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-aether-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "Overview" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <StatPlasma
                label="PnL"
                value={mockAgent.pnl}
                format="percent"
                change={mockAgent.pnl}
              />
              <StatPlasma
                label="Win Rate"
                value={mockAgent.winRate}
                format="percent"
              />
              <StatPlasma
                label="Total Actions"
                value={mockAgent.actions}
                format="number"
              />
              <StatPlasma
                label="Uptime"
                value={mockAgent.uptime}
              />
            </div>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg text-text-hi mb-4">
                  Recent Activity
                </h3>
                <LogStream entries={mockLogs} />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "Strategy" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg text-text-hi mb-4">
                  Strategy Configuration
                </h3>
                <pre className="p-4 bg-void-800 rounded-lg text-sm text-text-mid overflow-x-auto">
{`{
  "type": "momentum",
  "indicators": ["RSI", "MACD", "Volume"],
  "timeframe": "1h",
  "entry_rules": {
    "rsi_below": 30,
    "macd_cross": true,
    "volume_spike": 1.5
  },
  "exit_rules": {
    "rsi_above": 70,
    "stop_loss": -5,
    "take_profit": 10
  }
}`}
                </pre>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "Activity" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg text-text-hi mb-4">
                  Full Activity Log
                </h3>
                <LogStream entries={mockLogs} />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "Performance" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg text-text-hi mb-4">
                  Performance Chart
                </h3>
                <div className="h-64 flex items-center justify-center bg-void-800/50 rounded-lg">
                  <p className="text-text-low">
                    Equity curve chart coming soon
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </main>
  );
}
