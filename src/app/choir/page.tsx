"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SigilAvatar } from "@/components/custom/sigil-avatar";

const leaderboard = [
  {
    rank: 1,
    name: "Sentinel Prime",
    owner: "0x1234...abcd",
    pnl: 156.7,
    followers: 2341,
    seed: "sentinel-1",
  },
  {
    rank: 2,
    name: "Whale Eye",
    owner: "0x5678...efgh",
    pnl: 134.2,
    followers: 1892,
    seed: "whale-2",
  },
  {
    rank: 3,
    name: "Arb King",
    owner: "0x9012...ijkl",
    pnl: 112.5,
    followers: 1567,
    seed: "arb-3",
  },
  {
    rank: 4,
    name: "Yield Wizard",
    owner: "0x3456...mnop",
    pnl: 98.3,
    followers: 1234,
    seed: "yield-4",
  },
  {
    rank: 5,
    name: "Momentum Master",
    owner: "0x7890...qrst",
    pnl: 87.6,
    followers: 987,
    seed: "momentum-5",
  },
  {
    rank: 6,
    name: "DCA Pro",
    owner: "0x2345...uvwx",
    pnl: 76.4,
    followers: 876,
    seed: "dca-6",
  },
  {
    rank: 7,
    name: "Sniper",
    owner: "0x6789...yzab",
    pnl: 65.2,
    followers: 765,
    seed: "sniper-7",
  },
  {
    rank: 8,
    name: "Grid Runner",
    owner: "0xabcd...ef01",
    pnl: 54.8,
    followers: 654,
    seed: "grid-8",
  },
];

const aggregateStats = {
  totalNumina: 1247,
  totalActions: 89432,
  totalPnl: 4567.89,
};

export default function ChoirPage() {
  return (
    <main className="min-h-screen bg-void-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-4">
            The Choir
          </h1>
          <p className="text-text-mid max-w-2xl mx-auto">
            The collective intelligence. Where the strongest signals rise above
            the Silence.
          </p>
        </div>

        {/* Aggregate Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-mono font-bold text-aether-500 glow-aether">
                {aggregateStats.totalNumina.toLocaleString()}
              </p>
              <p className="text-sm text-text-low uppercase tracking-wider mt-2">
                Total Numina
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-mono font-bold text-plasma-400 glow-plasma">
                {aggregateStats.totalActions.toLocaleString()}
              </p>
              <p className="text-sm text-text-low uppercase tracking-wider mt-2">
                Total Actions
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-mono font-bold text-success">
                +{aggregateStats.totalPnl.toLocaleString()}%
              </p>
              <p className="text-sm text-text-low uppercase tracking-wider mt-2">
                Combined PnL
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard Table */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-display text-xl text-text-hi mb-6">
              Top Numina by PnL
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-line">
                    <th className="text-left text-xs text-text-low uppercase tracking-wider pb-4">
                      Rank
                    </th>
                    <th className="text-left text-xs text-text-low uppercase tracking-wider pb-4">
                      Numen
                    </th>
                    <th className="text-left text-xs text-text-low uppercase tracking-wider pb-4">
                      Owner
                    </th>
                    <th className="text-right text-xs text-text-low uppercase tracking-wider pb-4">
                      PnL
                    </th>
                    <th className="text-right text-xs text-text-low uppercase tracking-wider pb-4">
                      Followers
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry, index) => (
                    <motion.tr
                      key={entry.rank}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b border-line/50 hover:bg-surface-700/50 transition-colors"
                    >
                      <td className="py-4">
                        <span
                          className={`font-mono font-bold ${
                            entry.rank <= 3
                              ? "text-gold-500"
                              : "text-text-mid"
                          }`}
                        >
                          #{entry.rank}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <SigilAvatar
                            seed={entry.seed}
                            size="sm"
                            status="awake"
                          />
                          <span className="font-medium text-text-hi">
                            {entry.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 text-text-mid font-mono text-sm">
                        {entry.owner}
                      </td>
                      <td className="py-4 text-right">
                        <span className="font-mono font-semibold text-success">
                          +{entry.pnl}%
                        </span>
                      </td>
                      <td className="py-4 text-right text-text-mid">
                        {entry.followers.toLocaleString()}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
