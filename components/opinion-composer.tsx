"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SimulationBadge } from "@/components/simulation-badge"
import type { Consultation } from "@/lib/types"

type Sentiment = "positive" | "negative" | "neutral"

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "mr", label: "मराठी" },
  { code: "ta", label: "தமிழ்" },
  { code: "bn", label: "বাংলা" },
]

const STANCES: { value: "support" | "oppose" | "neutral"; label: string; tone: string }[] = [
  { value: "support", label: "Support", tone: "text-success" },
  { value: "neutral", label: "Suggest changes", tone: "text-warning-foreground" },
  { value: "oppose", label: "Oppose", tone: "text-destructive" },
]

function analyzeSentiment(text: string): { sentiment: Sentiment; themes: string[]; summary: string } {
  const lower = text.toLowerCase()
  const positive = ["support", "good", "great", "agree", "helpful", "benefit", "improve", "yes", "अच्छा", "सहमत"]
  const negative = ["oppose", "bad", "against", "waste", "problem", "disagree", "no", "worse", "विरोध", "समस्या"]
  const pos = positive.filter((w) => lower.includes(w)).length
  const neg = negative.filter((w) => lower.includes(w)).length
  let sentiment: Sentiment = "neutral"
  if (pos > neg) sentiment = "positive"
  else if (neg > pos) sentiment = "negative"

  const themeMap: Record<string, string[]> = {
    Budget: ["cost", "budget", "money", "fund", "expensive", "afford"],
    Safety: ["safety", "safe", "danger", "accident", "light", "secure"],
    Environment: ["water", "tree", "green", "pollution", "waste", "clean", "drain"],
    Accessibility: ["access", "elderly", "disabled", "ramp", "reach", "far"],
    Timeline: ["time", "delay", "fast", "slow", "urgent", "soon"],
  }
  const themes = Object.entries(themeMap)
    .filter(([, words]) => words.some((w) => lower.includes(w)))
    .map(([theme]) => theme)
  if (themes.length === 0) themes.push("General feedback")

  return {
    sentiment,
    themes: themes.slice(0, 3),
    summary:
      sentiment === "positive"
        ? "Your submission expresses broad support with constructive detail."
        : sentiment === "negative"
          ? "Your submission raises concerns that will be flagged for the review committee."
          : "Your submission offers balanced input with specific suggestions.",
  }
}

export function OpinionComposer({ consultation }: { consultation: Consultation }) {
  const [step, setStep] = useState<"compose" | "analyzing" | "review" | "done">("compose")
  const [language, setLanguage] = useState("en")
  const [stance, setStance] = useState<"support" | "oppose" | "neutral">("support")
  const [text, setText] = useState("")
  const [analysis, setAnalysis] = useState<ReturnType<typeof analyzeSentiment> | null>(null)

  function handleAnalyze() {
    setStep("analyzing")
    setTimeout(() => {
      setAnalysis(analyzeSentiment(text))
      setStep("review")
    }, 1600)
  }

  function handleSubmit() {
    setStep("done")
  }

  if (step === "done") {
    return (
      <Card className="p-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/12 text-success"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
        <h3 className="mt-4 text-lg font-semibold">Submission recorded</h3>
        <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground text-pretty">
          Your input has been added to consultation <span className="font-medium text-foreground">{consultation.id}</span>. You will
          receive a decision letter once the Ward Sabha concludes deliberation.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
          <span className="font-mono">Receipt: CC-{consultation.id}-{Math.floor(1000 + Math.random() * 9000)}</span>
        </div>
        <div className="mt-2">
          <SimulationBadge label="No data is persisted in this prototype" />
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Share your opinion</h3>
        <SimulationBadge label="AI analysis simulated" />
      </div>

      <AnimatePresence mode="wait">
        {step === "compose" && (
          <motion.div
            key="compose"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 space-y-4"
          >
            <div>
              <label className="text-xs font-medium text-muted-foreground">Response language</label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                      language === l.code
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Your position</label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {STANCES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setStance(s.value)}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                      stance === s.value ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                    } ${stance === s.value ? s.tone : "text-muted-foreground"}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">Your response</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                placeholder="Describe your views. You may write in any supported language — the platform translates and analyzes automatically."
                className="mt-1.5 w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-sm leading-relaxed outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
              />
              <p className="mt-1 text-xs text-muted-foreground">{text.trim().length} characters</p>
            </div>

            <Button onClick={handleAnalyze} disabled={text.trim().length < 10} className="w-full">
              Analyze &amp; preview
            </Button>
          </motion.div>
        )}

        {step === "analyzing" && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 flex flex-col items-center py-8 text-center"
          >
            <div className="relative h-12 w-12">
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-primary/30 border-t-primary"
                animate={{ rotate: 360 }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 0.9, ease: "linear" }}
              />
            </div>
            <p className="mt-4 text-sm font-medium">Processing with language AI</p>
            <p className="mt-1 text-xs text-muted-foreground">Translating, detecting sentiment &amp; extracting themes…</p>
          </motion.div>
        )}

        {step === "review" && analysis && (
          <motion.div
            key="review"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 space-y-4"
          >
            <div className="rounded-lg border border-border bg-muted/40 p-4">
              <p className="text-xs font-medium text-muted-foreground">AI ANALYSIS</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge
                  variant={
                    analysis.sentiment === "positive" ? "success" : analysis.sentiment === "negative" ? "destructive" : "muted"
                  }
                >
                  {analysis.sentiment} sentiment
                </Badge>
                {analysis.themes.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">{analysis.summary}</p>
            </div>

            <div className="rounded-lg border border-border p-4">
              <p className="text-xs font-medium text-muted-foreground">YOUR SUBMISSION</p>
              <p className="mt-1.5 text-sm leading-relaxed text-pretty">{text}</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep("compose")} className="flex-1">
                Edit
              </Button>
              <Button onClick={handleSubmit} className="flex-1">
                Confirm &amp; submit
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
