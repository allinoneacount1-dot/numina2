"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RiteStepper } from "@/components/custom/rite-stepper";
import { SigilAvatar } from "@/components/custom/sigil-avatar";

const steps = [
  { title: "Naming", description: "Choose a name" },
  { title: "Purpose", description: "Set the goal" },
  { title: "Strategy", description: "Define rules" },
  { title: "Bounds", description: "Set limits" },
  { title: "Tithe", description: "Stake energy" },
  { title: "Seal", description: "Deploy" },
];

const purposes = [
  {
    id: "trading",
    title: "Trading",
    description: "Automated buying and selling on DEXes",
    icon: "⟐",
  },
  {
    id: "monitor",
    title: "Monitoring",
    description: "Track prices, wallets, and on-chain events",
    icon: "👁",
  },
  {
    id: "task",
    title: "Task Automation",
    description: "Execute recurring tasks and workflows",
    icon: "⚡",
  },
];

export default function InvokePage() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [numenName, setNumenName] = React.useState("");
  const [purpose, setPurpose] = React.useState("");
  const [budget, setBudget] = React.useState("");
  const [maxPerTx, setMaxPerTx] = React.useState("");
  const [isSealing, setIsSealing] = React.useState(false);
  const [isComplete, setIsComplete] = React.useState(false);

  const seed = React.useMemo(() => {
    return numenName
      ? btoa(numenName + Date.now()).slice(0, 16)
      : "default-seed";
  }, [numenName]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSeal = async () => {
    setIsSealing(true);
    // Simulate transaction
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSealing(false);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <main className="min-h-screen bg-void-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <SigilAvatar seed={seed} size="xl" status="awake" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mt-8"
          >
            Your Numen is awake.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-text-mid mt-4"
          >
            {numenName} has been bound to the chain.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-8"
          >
            <Button variant="gold" onClick={() => window.location.href = "/sanctum"}>
              Return to The Sanctum
            </Button>
          </motion.div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-void-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl tracking-wider text-text-hi mb-4">
            The Rite of Invocation
          </h1>
          <p className="text-text-mid">
            Six steps to summon and bind your Numen to the chain.
          </p>
        </div>

        <RiteStepper
          steps={steps}
          currentStep={currentStep}
          className="mb-12"
        />

        <Card className="min-h-[400px]">
          <CardContent className="p-8">
            <AnimatePresence mode="wait">
              {currentStep === 0 && (
                <motion.div
                  key="naming"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl text-text-hi mb-2">
                      Name Your Numen
                    </h2>
                    <p className="text-text-mid">
                      Choose a name that will echo through the chain.
                    </p>
                  </div>
                  <div>
                    <label className="text-sm text-text-low uppercase tracking-wider">
                      Numen Name
                    </label>
                    <input
                      type="text"
                      value={numenName}
                      onChange={(e) => setNumenName(e.target.value)}
                      placeholder="e.g., Aethon, Pythia, Oracle..."
                      className="mt-2 w-full px-4 py-3 bg-void-800 border border-line rounded-lg text-text-hi placeholder:text-text-low focus:outline-none focus:border-aether-500"
                    />
                  </div>
                  {numenName && (
                    <div className="flex items-center gap-4 p-4 bg-void-800/50 rounded-lg">
                      <SigilAvatar seed={seed} size="md" status="awake" />
                      <div>
                        <p className="text-sm text-text-low">Your Sigil</p>
                        <p className="text-text-hi font-medium">{numenName}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {currentStep === 1 && (
                <motion.div
                  key="purpose"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl text-text-hi mb-2">
                      Define Purpose
                    </h2>
                    <p className="text-text-mid">
                      What shall your Numen do in the world?
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {purposes.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setPurpose(p.id)}
                        className={`p-6 rounded-xl border text-left transition-all ${
                          purpose === p.id
                            ? "border-aether-500 bg-aether-500/10 glow-aether"
                            : "border-line bg-void-800 hover:border-aether-500/50"
                        }`}
                      >
                        <div className="text-3xl mb-3">{p.icon}</div>
                        <h3 className="font-medium text-text-hi mb-1">
                          {p.title}
                        </h3>
                        <p className="text-sm text-text-mid">{p.description}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="strategy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl text-text-hi mb-2">
                      Set Strategy
                    </h2>
                    <p className="text-text-mid">
                      Choose a template or define custom rules.
                    </p>
                  </div>
                  <div className="p-8 bg-void-800/50 rounded-xl border border-line text-center">
                    <p className="text-text-low">
                      Strategy templates coming soon. For now, proceed to define
                      your bounds.
                    </p>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="bounds"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl text-text-hi mb-2">
                      Set Boundaries
                    </h2>
                    <p className="text-text-mid">
                      Define the limits within which your Numen may operate.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-text-low uppercase tracking-wider">
                        Budget (SOL)
                      </label>
                      <input
                        type="number"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="e.g., 10"
                        className="mt-2 w-full px-4 py-3 bg-void-800 border border-line rounded-lg text-text-hi placeholder:text-text-low focus:outline-none focus:border-aether-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-text-low uppercase tracking-wider">
                        Max per Transaction (SOL)
                      </label>
                      <input
                        type="number"
                        value={maxPerTx}
                        onChange={(e) => setMaxPerTx(e.target.value)}
                        placeholder="e.g., 1"
                        className="mt-2 w-full px-4 py-3 bg-void-800 border border-line rounded-lg text-text-hi placeholder:text-text-low focus:outline-none focus:border-aether-500"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="tithe"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl text-text-hi mb-2">
                      Tithe
                    </h2>
                    <p className="text-text-mid">
                      Stake energy to power your Numen&apos;s awakening.
                    </p>
                  </div>
                  <div className="p-8 bg-void-800/50 rounded-xl border border-line">
                    <div className="text-center">
                      <p className="text-4xl font-mono font-bold text-gold-500 glow-gold mb-2">
                        10 $LMN
                      </p>
                      <p className="text-text-mid">
                        Required tithe for invocation
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 5 && (
                <motion.div
                  key="seal"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl text-text-hi mb-2">
                      Seal the Binding
                    </h2>
                    <p className="text-text-mid">
                      Review your Numen&apos;s configuration and seal the
                      invocation.
                    </p>
                  </div>
                  <div className="p-6 bg-void-800/50 rounded-xl border border-line space-y-4">
                    <div className="flex items-center gap-4">
                      <SigilAvatar seed={seed} size="md" status="awake" />
                      <div>
                        <p className="font-display text-xl text-text-hi">
                          {numenName}
                        </p>
                        <p className="text-sm text-text-mid capitalize">
                          {purpose || "trading"}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-line">
                      <div>
                        <p className="text-xs text-text-low uppercase tracking-wider">
                          Budget
                        </p>
                        <p className="text-text-hi font-mono">
                          {budget || "10"} SOL
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-text-low uppercase tracking-wider">
                          Max per Tx
                        </p>
                        <p className="text-text-hi font-mono">
                          {maxPerTx || "1"} SOL
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="gold"
                    size="xl"
                    className="w-full"
                    onClick={handleSeal}
                    disabled={isSealing}
                  >
                    {isSealing ? "Sealing..." : "Seal the Binding"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between mt-8 pt-6 border-t border-line">
              <Button
                variant="ghost"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                Back
              </Button>
              {currentStep < steps.length - 1 && (
                <Button
                  variant="aether"
                  onClick={handleNext}
                  disabled={
                    (currentStep === 0 && !numenName) ||
                    (currentStep === 1 && !purpose)
                  }
                >
                  Continue
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
