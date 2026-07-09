'use client'

import { Logo } from '@/components/logo'
import { SimulationBadge } from '@/components/simulation-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useSession } from '@/lib/session'
import { cn } from '@/lib/utils'
import type { Role } from '@/lib/types'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Smartphone,
  UserRound,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const roles: {
  id: Role
  title: string
  desc: string
  icon: typeof UserRound
  dest: string
}[] = [
  {
    id: 'citizen',
    title: 'Citizen',
    desc: 'Participate in consultations for your Gram Panchayat or Ward Sabha.',
    icon: UserRound,
    dest: '/citizen',
  },
  {
    id: 'official',
    title: 'Government Official',
    desc: 'Launch consultations, review AI consensus and publish decisions.',
    icon: Building2,
    dest: '/official',
  },
  {
    id: 'admin',
    title: 'Platform Admin',
    desc: 'Oversee jurisdictions, integrity alerts and Cisco integrations.',
    icon: ShieldCheck,
    dest: '/official',
  },
]

type Step = 'role' | 'phone' | 'otp'

export default function LoginPage() {
  const router = useRouter()
  const { setRole } = useSession()
  const [step, setStep] = useState<Step>('role')
  const [selected, setSelected] = useState<Role>('citizen')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [verifying, setVerifying] = useState(false)
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  const dest = roles.find((r) => r.id === selected)?.dest ?? '/citizen'

  const handleOtpChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return
    const next = [...otp]
    next[i] = v
    setOtp(next)
    if (v && i < 3) otpRefs.current[i + 1]?.focus()
  }

  useEffect(() => {
    if (step !== 'otp') return
    if (!otp.every((d) => d !== '')) return

    setVerifying(true)
    const t = setTimeout(() => {
      setRole(selected)
      router.push(dest)
    }, 1200)
    return () => clearTimeout(t)
  }, [step, otp, selected, dest, router, setRole])

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(circle_at_25%_15%,white,transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:26px_26px]" />
        <Link href="/" className="relative">
          <span className="inline-flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-xl bg-primary-foreground/15">
              <ShieldCheck className="size-4.5" />
            </span>
            <span className="font-display text-[15px] font-bold">CivicConnect</span>
          </span>
        </Link>
        <div className="relative max-w-md">
          <blockquote className="text-2xl font-semibold leading-snug tracking-tight text-balance">
            &ldquo;Democracy is not just the ballot once in five years — it is every decision, heard
            in every language, through every channel.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-primary-foreground/70">
            Participative Democracy Network · Cisco Silver Flag CSR
          </p>
        </div>
        <div className="relative flex items-center gap-2 text-sm text-primary-foreground/80">
          <ShieldCheck className="size-4" />
          Secured with Cisco Duo · One person, one voice
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-5 lg:hidden">
          <Link href="/">
            <Logo />
          </Link>
          <Button variant="ghost" size="sm" render={<Link href="/">Home</Link>} />
        </div>
        <div className="flex flex-1 items-center justify-center p-5">
          <div className="w-full max-w-md">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  {step === 'role' && 'Choose how you sign in'}
                  {step === 'phone' && 'Verify your number'}
                  {step === 'otp' && 'Enter the code'}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step === 'role' && 'Select your role to continue.'}
                  {step === 'phone' && 'We will send a one-time password to your phone.'}
                  {step === 'otp' && 'A 4-digit code was sent to your device.'}
                </p>
              </div>
              <SimulationBadge label="Mock OTP" />
            </div>

            <AnimatePresence mode="wait">
              {step === 'role' && (
                <motion.div
                  key="role"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-3"
                >
                  {roles.map((r) => {
                    const Icon = r.icon
                    const active = selected === r.id
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelected(r.id)}
                        className={cn(
                          'flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all',
                          active
                            ? 'border-primary bg-primary/5 ring-1 ring-primary'
                            : 'border-border bg-card hover:border-primary/40 hover:bg-muted/50',
                        )}
                      >
                        <span
                          className={cn(
                            'flex size-11 items-center justify-center rounded-xl',
                            active ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
                          )}
                        >
                          <Icon className="size-5" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-semibold">{r.title}</span>
                          <span className="block text-sm text-muted-foreground">{r.desc}</span>
                        </span>
                        {active && <CheckCircle2 className="size-5 text-primary" />}
                      </button>
                    )
                  })}
                  <Button
                    className="mt-2 h-11 w-full text-sm"
                    onClick={() => setStep('phone')}
                  >
                    Continue <ArrowRight />
                  </Button>
                </motion.div>
              )}

              {step === 'phone' && (
                <motion.div
                  key="phone"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-4"
                >
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Mobile number</span>
                    <span className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 focus-within:ring-1 focus-within:ring-primary">
                      <Smartphone className="size-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">+91</span>
                      <input
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="98765 43210"
                        className="h-11 flex-1 bg-transparent text-sm outline-none"
                      />
                    </span>
                  </label>
                  <div className="rounded-xl bg-muted p-3 text-xs text-muted-foreground">
                    Demo tip: enter any number — no real SMS is sent. Signing in as{' '}
                    <span className="font-medium text-foreground">
                      {roles.find((r) => r.id === selected)?.title}
                    </span>
                    .
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="h-11" onClick={() => setStep('role')}>
                      <ArrowLeft /> Back
                    </Button>
                    <Button
                      className="h-11 flex-1 text-sm"
                      disabled={phone.length < 10}
                      onClick={() => setStep('otp')}
                    >
                      Send OTP <ArrowRight />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 'otp' && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="flex justify-center gap-3">
                    {otp.map((d, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          otpRefs.current[i] = el
                        }}
                        inputMode="numeric"
                        maxLength={1}
                        value={d}
                        disabled={verifying}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Backspace' && !otp[i] && i > 0)
                            otpRefs.current[i - 1]?.focus()
                        }}
                        className="size-14 rounded-xl border border-border bg-card text-center text-xl font-semibold outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    ))}
                  </div>
                  <div className="rounded-xl bg-muted p-3 text-center text-xs text-muted-foreground">
                    Demo code:{' '}
                    <button
                      type="button"
                      className="font-semibold text-primary underline-offset-2 hover:underline"
                      onClick={() => setOtp(['1', '2', '3', '4'])}
                    >
                      tap to autofill 1 2 3 4
                    </button>
                  </div>
                  {verifying ? (
                    <div className="flex items-center justify-center gap-2 text-sm text-primary">
                      <Loader2 className="size-4 animate-spin" /> Verifying with Cisco Duo…
                    </div>
                  ) : (
                    <Button variant="ghost" className="w-full" onClick={() => { setStep('phone'); setOtp(['', '', '', '']); setVerifying(false) }}>
                      <ArrowLeft /> Change number
                    </Button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center gap-2">
              <Badge variant="muted" className="gap-1">
                <ShieldCheck className="size-3 text-success" /> Identity protected
              </Badge>
              <Badge variant="muted">Frontend PoC</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
