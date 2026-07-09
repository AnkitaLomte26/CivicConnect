'use client'

import { PageHeader } from '@/components/app-shell'
import { PageTransition } from '@/components/page-transition'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Loader2,
  MessageSquare,
  Mic,
  Phone,
  Send,
} from 'lucide-react'
import { useState } from 'react'

type Channel = 'ivr' | 'sms' | 'voice'
type Step = 'idle' | 'active' | 'done'

const flows: {
  id: Channel
  title: string
  desc: string
  icon: typeof Phone
  script: string[]
}[] = [
  {
    id: 'ivr',
    title: 'IVR Phone Call',
    desc: 'Dial the panchayat hotline and press keys to register your view.',
    icon: Phone,
    script: [
      'Connecting to Shivpur Gram Panchayat IVR…',
      'Welcome. Press 1 for the Water Supply consultation.',
      'Press 1 to support, 2 to oppose, 3 for conditional support.',
      'Recording your response…',
      'Thank you. Your voice has been verified and recorded.',
    ],
  },
  {
    id: 'sms',
    title: 'SMS Reply',
    desc: 'Reply to the invitation SMS with a keyword to participate.',
    icon: MessageSquare,
    script: [
      'Sending SMS to +91 98765 43210…',
      'Reply received: "SUPPORT WATER"',
      'Parsing keyword and matching to consultation…',
      'Response recorded via SMS channel.',
    ],
  },
  {
    id: 'voice',
    title: 'Voice Note',
    desc: 'Record a voice message in your preferred language.',
    icon: Mic,
    script: [
      'Microphone access granted (simulated)…',
      'Recording voice note in मराठी…',
      'Transcribing and translating with language AI…',
      'Voice note added to consultation cluster.',
    ],
  },
]

export default function ChannelsPage() {
  const [active, setActive] = useState<Channel | null>(null)
  const [step, setStep] = useState<Step>('idle')
  const [scriptIndex, setScriptIndex] = useState(0)

  function startFlow(channel: Channel) {
    setActive(channel)
    setStep('active')
    setScriptIndex(0)
    const flow = flows.find((f) => f.id === channel)!
    let i = 0
    const interval = setInterval(() => {
      i++
      if (i >= flow.script.length) {
        clearInterval(interval)
        setStep('done')
      } else {
        setScriptIndex(i)
      }
    }, 1400)
  }

  function reset() {
    setActive(null)
    setStep('idle')
    setScriptIndex(0)
  }

  const currentFlow = flows.find((f) => f.id === active)

  return (
    <PageTransition>
      <PageHeader
        title="Voice &amp; SMS"
        description="Participate without a smartphone. Every channel counts equally toward the consensus."
        action={<SimulationBadge label="Channel simulation" />}
      />

      <div className="space-y-6 px-5 py-6 md:px-8">
        <Card className="bg-primary p-6 text-primary-foreground">
          <h2 className="text-lg font-semibold">No smartphone? No problem.</h2>
          <p className="mt-1 text-sm text-primary-foreground/80">
            CivicConnect accepts participation via IVR phone calls, SMS keywords and recorded voice notes.
            Your identity is verified but never exposed in the results.
          </p>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          {flows.map((f) => {
            const Icon = f.icon
            const isActive = active === f.id && step !== 'idle'
            return (
              <Card key={f.id} className={`p-5 ${isActive ? 'ring-2 ring-primary' : ''}`}>
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-3 text-base font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                <Button
                  className="mt-4 w-full"
                  variant={isActive ? 'secondary' : 'default'}
                  disabled={step === 'active'}
                  onClick={() => startFlow(f.id)}
                >
                  {isActive && step === 'done' ? (
                    <><CheckCircle2 /> Completed</>
                  ) : (
                    <><Send /> Try {f.title}</>
                  )}
                </Button>
              </Card>
            )
          })}
        </div>

        <AnimatePresence>
          {currentFlow && step !== 'idle' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{currentFlow.title} simulation</h3>
                  <Badge variant={step === 'done' ? 'success' : 'default'}>
                    {step === 'done' ? 'Complete' : 'In progress'}
                  </Badge>
                </div>

                <ul className="mt-4 space-y-2">
                  {currentFlow.script.map((line, i) => (
                    <li
                      key={i}
                      className={`flex items-center gap-2 text-sm ${
                        i <= scriptIndex ? 'text-foreground' : 'text-muted-foreground/40'
                      }`}
                    >
                      {i < scriptIndex || step === 'done' ? (
                        <CheckCircle2 className="size-4 shrink-0 text-success" />
                      ) : i === scriptIndex && step === 'active' ? (
                        <Loader2 className="size-4 shrink-0 animate-spin text-primary" />
                      ) : (
                        <span className="size-4 shrink-0 rounded-full border border-border" />
                      )}
                      {line}
                    </li>
                  ))}
                </ul>

                {step === 'done' && (
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-sm text-success">
                      Participation recorded via {currentFlow.id.toUpperCase()} channel.
                    </p>
                    <Button variant="outline" size="sm" onClick={reset}>
                      Try another channel
                    </Button>
                  </div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
