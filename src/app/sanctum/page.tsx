"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { NumenCard } from "@/components/custom/numen-card";
import { AetherMeter } from "@/components/custom/aether-meter";
import { LogStream } from "@/components/custom/log-stream";

const mockNumina = [
  {
    id: "1",
    name: "Aethon",
    seed: "aethon-seed-123",
    status: "awake" as const,
    pnl: 12.45,
    lastAction: "Swap 50 SOL → USDC",
  },
  {
    id: "2",
    name: "Pythia",
    seed: "pythia-seed-456",
    status: "awake" as const,
    pnl: -3.21,
    lastAction: "Price alert: BTC > $70k",
  },
  {
    id: "3",
    name: "Oracle",
    seed: "oracle-seed-789",
    status: "silence" as const,
    pnl: 8.67,
    lastAction: "Monitoring SOL/ETH ratio",
  },
];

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
    numenName: "Pythia",
    kind: "alert" as const,
    message: "BTC price exceeded $70,000 threshold",
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: "3",
    numenName: "Aethon",
    kind: "decision" as const,
    message: "Market sentiment analysis: bullish divergence detected",
    timestamp: new Date(Date.now() - 600000),
  },
];

export default function SanctumPage() {
  return (
    <main className="min-h-screen bg-void-900">
      {/* Header */}
      <div className="border-b border-line/50 bg-void-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl tracking-wider text-text-hi">
                The Sanctum
              </h1>
              <p className="text-text-mid mt-1">
                Your personal altar. All your Numina in one view.
              </p>
            </div>
            <AetherMeter balance={1250.42} energy={78} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Numen Grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl tracking-wider text-text-hi">
                Your Numina
              </h2>
              <Button variant="gold">Begin the Rite</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockNumina.map((numen, index) => (
                <motion.div
                  key={numen.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <NumenCard
                    name={numen.name}
                    seed={numen.seed}
                    status={numen.status}
                    pnl={numen.pnl}
                    lastAction={numen.lastAction}
                    onClick={() =>
                      window.location.href = `/numen/${numen.id}`
                    }
                  />
                </motion.div>
              ))}
            </div>

            {mockNumina.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl text-surface-600 mb-4">◈</div>
                <h3 className="font-display text-xl text-text-hi mb-2">
                  No Numina answer yet.
                </h3>
                <p className="text-text-mid mb-6">Light the first.</p>
                <Button variant="gold">Begin the Rite</Button>
              </div>
            )}
          </div>

          {/* Log Stream */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-xl tracking-wider text-text-hi mb-6">
              Activity Log
            </h2>
            <LogStream entries={mockLogs} />
          </div>
        </div>
      </div>
    </main>
  );
}
