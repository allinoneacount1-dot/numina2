"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SigilAvatar } from "@/components/custom/sigil-avatar";

const strategies = [
  {
    id: "1",
    title: "Momentum Master",
    description: "RSI + MACD based momentum strategy for volatile markets",
    author: "0x1234...abcd",
    risk: "Medium",
    roi: 23.5,
    clones: 456,
    seed: "momentum-1",
  },
  {
    id: "2",
    title: "Whale Tracker",
    description: "Monitor and follow large wallet movements",
    author: "0x5678...efgh",
    risk: "High",
    roi: 45.2,
    clones: 234,
    seed: "whale-2",
  },
  {
    id: "3",
    title: "DCA Bot",
    description: "Dollar-cost averaging with dynamic allocation",
    author: "0x9012...ijkl",
    risk: "Low",
    roi: 12.8,
    clones: 891,
    seed: "dca-3",
  },
  {
    id: "4",
    title: "Arb Hunter",
    description: "Cross-DEX arbitrage opportunities",
    author: "0x3456...mnop",
    risk: "High",
    roi: 67.3,
    clones: 123,
    seed: "arb-4",
  },
  {
    id: "5",
    title: "Sentinel",
    description: "Price alerts and on-chain event monitoring",
    author: "0x7890...qrst",
    risk: "Low",
    roi: 0,
    clones: 567,
    seed: "sentinel-5",
  },
  {
    id: "6",
    title: "Yield Farmer",
    description: "Automated yield optimization across protocols",
    author: "0x2345...uvwx",
    risk: "Medium",
    roi: 31.2,
    clones: 345,
    seed: "yield-6",
  },
];

const riskColors = {
  Low: "text-success bg-success/10",
  Medium: "text-warning bg-warning/10",
  High: "text-danger bg-danger/10",
};

export default function PantheonPage() {
  const [filter, setFilter] = React.useState("all");

  const filteredStrategies =
    filter === "all"
      ? strategies
      : strategies.filter(
          (s) => s.risk.toLowerCase() === filter
        );

  return (
    <main className="min-h-screen bg-void-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-4">
            The Pantheon
          </h1>
          <p className="text-text-mid max-w-2xl mx-auto">
            Discover strategies crafted by the community. Clone a Numen and make
            it your own.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mb-8">
          {["all", "low", "medium", "high"].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilter(risk)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === risk
                  ? "bg-aether-500 text-white"
                  : "bg-surface-700 text-text-mid hover:text-text-hi"
              }`}
            >
              {risk === "all" ? "All Risks" : risk.charAt(0).toUpperCase() + risk.slice(1)}
            </button>
          ))}
        </div>

        {/* Strategy Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStrategies.map((strategy, index) => (
            <motion.div
              key={strategy.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="h-full hover:border-aether-500/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <SigilAvatar seed={strategy.seed} size="sm" status="awake" />
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        riskColors[strategy.risk as keyof typeof riskColors]
                      }`}
                    >
                      {strategy.risk}
                    </span>
                  </div>

                  <h3 className="font-display text-lg text-text-hi mb-2">
                    {strategy.title}
                  </h3>
                  <p className="text-sm text-text-mid mb-4">
                    {strategy.description}
                  </p>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-text-low">
                      by {strategy.author}
                    </span>
                    <span className="text-text-mid">
                      {strategy.clones} clones
                    </span>
                  </div>

                  {strategy.roi > 0 && (
                    <div className="mb-4">
                      <p className="text-xs text-text-low uppercase tracking-wider">
                        Avg ROI
                      </p>
                      <p className="text-xl font-mono font-semibold text-success">
                        +{strategy.roi}%
                      </p>
                    </div>
                  )}

                  <Button variant="outline" className="w-full">
                    Clone this Numen
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
