"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StatPlasma } from "@/components/custom/stat-plasma";

export default function AetherPage() {
  const [stakeAmount, setStakeAmount] = React.useState("");
  const [unstakeAmount, setUnstakeAmount] = React.useState("");

  return (
    <main className="min-h-screen bg-void-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-4">
            The Aether
          </h1>
          <p className="text-text-mid max-w-2xl mx-auto">
            The pool of energy that powers all Numina. Stake $LMN to fuel the
            collective.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Treasury Stats */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-xl text-text-hi mb-6">
                  Treasury Overview
                </h2>
                <div className="grid grid-cols-2 gap-6">
                  <StatPlasma
                    label="Total Staked"
                    value={1250000}
                    format="currency"
                  />
                  <StatPlasma
                    label="Your Stake"
                    value={1250.42}
                    format="currency"
                  />
                  <StatPlasma
                    label="Energy Generated"
                    value={78}
                    format="number"
                  />
                  <StatPlasma
                    label="APY"
                    value={12.5}
                    format="percent"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-xl text-text-hi mb-4">
                  Energy Mechanics
                </h2>
                <div className="space-y-4 text-sm text-text-mid">
                  <p>
                    Energy is consumed when your Numen executes actions. Higher
                    stake means more energy for your agents.
                  </p>
                  <div className="p-4 bg-void-800/50 rounded-lg">
                    <p className="text-text-low mb-2">Energy Formula:</p>
                    <p className="font-mono text-aether-500">
                      energy = stake × 0.1 × uptime_factor
                    </p>
                  </div>
                  <p>
                    When energy depletes, your Numen enters Silence until
                    recharged through staking or manual tithe.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stake/Unstake */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-xl text-text-hi mb-6">
                  Stake $LMN
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-low uppercase tracking-wider">
                      Amount
                    </label>
                    <input
                      type="number"
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="mt-2 w-full px-4 py-3 bg-void-800 border border-line rounded-lg text-text-hi placeholder:text-text-low focus:outline-none focus:border-aether-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    {[10, 50, 100, 500].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setStakeAmount(amount.toString())}
                        className="flex-1 px-3 py-2 bg-surface-700 border border-line rounded-lg text-sm text-text-mid hover:text-text-hi hover:border-aether-500/50 transition-colors"
                      >
                        {amount}
                      </button>
                    ))}
                  </div>
                  <Button variant="gold" className="w-full" disabled={!stakeAmount}>
                    Stake
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-xl text-text-hi mb-6">
                  Unstake $LMN
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-text-low uppercase tracking-wider">
                      Amount
                    </label>
                    <input
                      type="number"
                      value={unstakeAmount}
                      onChange={(e) => setUnstakeAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="mt-2 w-full px-4 py-3 bg-void-800 border border-line rounded-lg text-text-hi placeholder:text-text-low focus:outline-none focus:border-aether-500"
                    />
                  </div>
                  <p className="text-xs text-text-low">
                    Unstaking takes 24 hours to process. Energy will be reduced
                    proportionally.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    disabled={!unstakeAmount}
                  >
                    Unstake
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-xl text-text-hi mb-4">
                  Recent Transactions
                </h2>
                <div className="space-y-3">
                  {[
                    { type: "stake", amount: 100, date: "2 hours ago" },
                    { type: "reward", amount: 12.5, date: "1 day ago" },
                    { type: "stake", amount: 50, date: "3 days ago" },
                  ].map((tx, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-void-800/50 rounded-lg"
                    >
                      <div>
                        <p className="text-sm text-text-hi capitalize">
                          {tx.type}
                        </p>
                        <p className="text-xs text-text-low">{tx.date}</p>
                      </div>
                      <span
                        className={`font-mono font-medium ${
                          tx.type === "reward"
                            ? "text-success"
                            : "text-text-mid"
                        }`}
                      >
                        {tx.type === "reward" ? "+" : "-"}
                        {tx.amount} $LMN
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
