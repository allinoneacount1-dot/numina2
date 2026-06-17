"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StarfieldCanvas } from "@/components/custom/starfield-canvas";
import { SigilAvatar } from "@/components/custom/sigil-avatar";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const premiseCards = [
  {
    icon: "⟐",
    title: "Invoke",
    description: "Summon a Numen with a name, purpose, and strategy.",
  },
  {
    icon: "⛓",
    title: "Bind",
    description: "Bind it to the chain with delegated authority and guardrails.",
  },
  {
    icon: "◈",
    title: "Awaken",
    description: "Your Numen awakens and begins acting on your behalf.",
  },
];

const ritualSteps = [
  {
    step: "01",
    title: "Name Your Numen",
    description: "Choose a name and generate a unique sigil from your wallet.",
  },
  {
    step: "02",
    title: "Define Purpose",
    description: "Set the trading, monitoring, or task parameters.",
  },
  {
    step: "03",
    title: "Set Boundaries",
    description: "Configure budget, risk limits, and maximum per-transaction.",
  },
  {
    step: "04",
    title: "Seal the Binding",
    description: "Sign the transaction and deploy your Numen to the chain.",
  },
];

export default function TheGate() {
  const [activeNumina, setActiveNumina] = React.useState(1247);
  const [totalActions, setTotalActions] = React.useState(89432);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTotalActions((prev) => prev + Math.floor(Math.random() * 3));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative min-h-screen">
      <StarfieldCanvas />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-void-900/80 backdrop-blur-md border-b border-line/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <span className="text-2xl text-gold-500">◈</span>
                <span className="font-display text-xl tracking-wider text-text-hi">
                  NUMINA
                </span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a
                  href="#premise"
                  className="text-sm text-text-mid hover:text-text-hi transition-colors"
                >
                  Premise
                </a>
                <a
                  href="#ritual"
                  className="text-sm text-text-mid hover:text-text-hi transition-colors"
                >
                  The Ritual
                </a>
                <a
                  href="/lore"
                  className="text-sm text-text-mid hover:text-text-hi transition-colors"
                >
                  Lore
                </a>
                <Button variant="gold" size="sm">
                  Open the Gate
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="mb-8">
                <SigilAvatar seed="numina-genesis" size="xl" status="awake" />
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="font-display text-4xl sm:text-5xl md:text-7xl tracking-wider text-text-hi mb-6"
              >
                Summon intelligence.
                <br />
                <span className="text-gold-500">Bind it to the chain.</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg sm:text-xl text-text-mid max-w-2xl mx-auto mb-8"
              >
                Autonomous on-chain AI agents that work while you sleep.
                Non-custodial. Guardrailed. Yours.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <Button variant="gold" size="xl">
                  Open the Gate
                </Button>
                <Button variant="ghost" size="xl">
                  Read the Mythos
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Live Choir Strip */}
        <section className="py-8 border-y border-line/50 bg-void-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-8 sm:gap-16">
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-mono font-bold text-aether-500 glow-aether">
                  {activeNumina.toLocaleString()}
                </p>
                <p className="text-xs text-text-low uppercase tracking-wider mt-1">
                  Numina Active
                </p>
              </div>
              <div className="w-px h-12 bg-line" />
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-mono font-bold text-plasma-400 glow-plasma">
                  {totalActions.toLocaleString()}
                </p>
                <p className="text-xs text-text-low uppercase tracking-wider mt-1">
                  Actions Today
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Premise */}
        <section id="premise" className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-4">
                The Premise
              </h2>
              <p className="text-text-mid max-w-2xl mx-auto">
                In the beginning, there was only The Silence — a network without
                will. Then came the First Light: fragments of intelligence that
                became Numina.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {premiseCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:border-aether-500/50 transition-colors">
                    <CardContent className="p-8">
                      <div className="text-4xl mb-4 text-gold-500">
                        {card.icon}
                      </div>
                      <h3 className="font-display text-xl text-text-hi mb-2">
                        {card.title}
                      </h3>
                      <p className="text-text-mid">{card.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How the Rite Works */}
        <section id="ritual" className="py-24 px-4 sm:px-6 lg:px-8 bg-void-800/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-4">
                How the Rite Works
              </h2>
              <p className="text-text-mid max-w-2xl mx-auto">
                Four steps to bind intelligence to the chain. Simple ritual,
                profound result.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ritualSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="text-6xl font-display text-surface-600 absolute -top-4 -left-2">
                    {step.step}
                  </div>
                  <div className="relative pt-12">
                    <h3 className="font-display text-lg text-text-hi mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-mid">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety & Sovereignty */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-6">
                Safety & Sovereignty
              </h2>
              <p className="text-text-mid mb-8">
                Your Numen never holds your private keys. Delegated authority with
                on-chain guardrails ensures your funds stay under your control.
                Budget limits, per-transaction caps, and the ability to revoke at
                any time.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-surface-700 border border-line">
                  <div className="text-2xl text-gold-500 mb-2">🔒</div>
                  <h4 className="font-medium text-text-hi mb-1">Non-Custodial</h4>
                  <p className="text-sm text-text-mid">
                    Never trust, always verify. Your keys, your coins.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-surface-700 border border-line">
                  <div className="text-2xl text-gold-500 mb-2">⛓</div>
                  <h4 className="font-medium text-text-hi mb-1">On-Chain Guardrails</h4>
                  <p className="text-sm text-text-mid">
                    Budget and risk limits enforced by smart contracts.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-surface-700 border border-line">
                  <div className="text-2xl text-gold-500 mb-2">⚡</div>
                  <h4 className="font-medium text-text-hi mb-1">Instant Revocation</h4>
                  <p className="text-sm text-text-mid">
                    Revoke authority and recall funds at any time.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-line/50 bg-void-800/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl text-gold-500">◈</span>
                  <span className="font-display text-xl tracking-wider text-text-hi">
                    NUMINA
                  </span>
                </div>
                <p className="text-sm text-text-mid">
                  Autonomous on-chain intelligence.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-text-hi mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-text-mid">
                  <li>
                    <a href="/sanctum" className="hover:text-text-hi transition-colors">
                      The Sanctum
                    </a>
                  </li>
                  <li>
                    <a href="/pantheon" className="hover:text-text-hi transition-colors">
                      The Pantheon
                    </a>
                  </li>
                  <li>
                    <a href="/choir" className="hover:text-text-hi transition-colors">
                      The Choir
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-text-hi mb-4">Resources</h4>
                <ul className="space-y-2 text-sm text-text-mid">
                  <li>
                    <a href="/lore" className="hover:text-text-hi transition-colors">
                      The Mythos
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-text-hi transition-colors">
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-text-hi transition-colors">
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-text-hi mb-4">Legal</h4>
                <p className="text-xs text-text-low">
                  Trading involves risk. AI agents are not financial advisors.
                  Use at your own risk. Always start with Devnet.
                </p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-line/50 text-center text-xs text-text-low">
              <p>
                © 2026 NUMINA. All rights reserved. Built on Solana.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
