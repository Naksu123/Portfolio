import { useRef, useState } from 'react';
import { Bell, Gauge, LineChart, Wallet, Zap } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export type WattipidScreen = 'monitor' | 'budget' | 'insights' | 'alerts';

interface WattipidPhone3DProps {
  compact?: boolean;
}

const SCREENS: {
  id: WattipidScreen;
  label: string;
  icon: typeof Gauge;
  heading: string;
  subtitle: string;
}[] = [
  {
    id: 'monitor',
    label: 'Monitor',
    icon: Gauge,
    heading: 'Consumption Monitor',
    subtitle: 'Track live electricity usage overview',
  },
  {
    id: 'budget',
    label: 'Budget',
    icon: Wallet,
    heading: 'Energy Budget',
    subtitle: 'Manage monthly electricity thresholds',
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: LineChart,
    heading: 'Usage Insights',
    subtitle: 'Daily pattern & efficiency view',
  },
  {
    id: 'alerts',
    label: 'Alerts',
    icon: Bell,
    heading: 'Smart Notifications',
    subtitle: 'Energy-saving reminders & alerts',
  },
];

/**
 * Interactive 3D smartphone chassis showcase for Wattipid.
 * Built with layered hardware-accelerated CSS 3D transforms for crisp readability.
 */
export function WattipidPhone3D({ compact = false }: WattipidPhone3DProps) {
  const [screen, setScreen] = useState<WattipidScreen>('monitor');
  const stageRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 22 });
  const sy = useSpring(py, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(sx, [0, 1], [-12, 12]);
  const rotateX = useTransform(sy, [0, 1], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      className={`flex flex-col items-center gap-6 ${
        compact ? '' : 'lg:flex-row lg:items-center lg:justify-between lg:gap-8'
      }`}
    >
      {/* 3D Phone Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: '1200px' }}
        className="relative flex w-full max-w-[300px] items-center justify-center py-3"
      >
        {/* Soft ambient studio shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 h-8 w-44 rounded-full bg-black/35 blur-xl"
        />

        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className={`relative rounded-[36px] border-[5px] border-[#333834] bg-[#141514] p-2.5 shadow-[0_24px_50px_-14px_rgba(12,13,12,0.75)] ${
            compact ? 'w-[236px]' : 'w-[264px]'
          }`}
        >
          {/* Side bezel metallic edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[6px] rounded-[40px] border border-[rgba(244,241,234,0.12)]"
          />

          {/* Top dynamic island / speaker notch */}
          <div className="mx-auto mb-2.5 flex h-4 w-20 items-center justify-center rounded-full bg-[#0B0C0B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3A443D]" />
          </div>

          {/* Mobile Screen Viewport */}
          <div className="min-h-[340px] rounded-[24px] border border-[var(--charcoal-border)] bg-[var(--charcoal)] p-3.5 text-[var(--ink-light)]">
            {/* App Top Bar */}
            <div className="flex items-center justify-between border-b border-[var(--charcoal-border)] pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--sage-tint)] text-[var(--sage-light)]">
                  <Zap className="h-3.5 w-3.5" />
                </span>
                <span className="font-display text-xs font-semibold tracking-tight">Wattipid</span>
              </div>
              <span className="rounded border border-[var(--sage-border)] bg-[var(--sage-tint)] px-1.5 py-0.5 font-mono-tech text-[9px] text-[var(--sage-light)] uppercase">
                Concept UI
              </span>
            </div>

            {/* Active Screen Content */}
            <div className="mt-3">
              {screen === 'monitor' && (
                <div className="space-y-3">
                  <div className="rounded-lg border border-[var(--charcoal-border)] bg-[var(--charcoal-elevated)] p-3">
                    <p className="font-mono-tech text-[10px] text-[var(--ink-light-subtle)] uppercase">
                      Electricity Consumption
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-[var(--ink-light)]">
                      Monitoring View
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--charcoal-deep)]">
                      <div className="h-full w-3/5 rounded-full bg-[var(--sage-light)]" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono-tech text-[10px] text-[var(--ink-light-muted)] uppercase">
                      Tracked Channels
                    </p>
                    {['Living Area Load', 'Cooling Unit', 'Workstation'].map((label, idx) => (
                      <div
                        key={label}
                        className="flex items-center justify-between rounded-md border border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/65 px-2.5 py-2 text-[11px]"
                      >
                        <span className="text-[var(--ink-light-muted)]">{label}</span>
                        <span className="font-mono-tech text-[10px] text-[var(--sage-light)]">
                          Ch 0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {screen === 'budget' && (
                <div className="space-y-3">
                  <div className="flex flex-col items-center rounded-lg border border-[var(--charcoal-border)] bg-[var(--charcoal-elevated)] p-3.5 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[var(--sage-light)] border-r-[var(--charcoal-border)]">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--sage-light)]">
                        BUDGET
                      </span>
                    </div>
                    <p className="mt-2.5 font-display text-sm font-semibold">
                      Monthly Cap Planner
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--ink-light-muted)]">
                      Set spending limits & track allowance
                    </p>
                  </div>

                  <div className="rounded-md border border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/70 p-2.5 text-[11px] text-[var(--ink-light-muted)]">
                    Budget management keeps household energy costs predictable across billing cycles.
                  </div>
                </div>
              )}

              {screen === 'insights' && (
                <div className="space-y-3">
                  <div className="rounded-lg border border-[var(--charcoal-border)] bg-[var(--charcoal-elevated)] p-3">
                    <p className="font-mono-tech text-[10px] text-[var(--ink-light-subtle)] uppercase">
                      Usage Insights
                    </p>
                    <div className="mt-3 flex h-24 items-end gap-1.5">
                      {[42, 68, 55, 84, 62, 48, 72].map((h, i) => (
                        <div key={i} className="flex flex-1 flex-col items-center gap-1">
                          <div
                            style={{ height: `${h}%` }}
                            className={`w-full rounded-t-sm ${
                              i === 3 ? 'bg-[var(--sage-light)]' : 'bg-[var(--sage)]/45'
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-md border border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/70 p-2.5 text-[11px] text-[var(--ink-light-muted)]">
                    Highlights peak-hour consumption windows to support smarter energy habits.
                  </div>
                </div>
              )}

              {screen === 'alerts' && (
                <div className="space-y-2.5">
                  <div className="rounded-md border border-[var(--sage-border)] bg-[var(--sage-tint)] p-2.5">
                    <p className="font-mono-tech text-[10px] font-semibold text-[var(--sage-light)] uppercase">
                      Threshold Notification
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--ink-light)]">
                      Receive timely alerts when daily consumption nears your configured target.
                    </p>
                  </div>
                  <div className="rounded-md border border-[var(--charcoal-border)] bg-[var(--charcoal-elevated)] p-2.5">
                    <p className="font-mono-tech text-[10px] text-[var(--ink-light-muted)] uppercase">
                      Energy-Saving Tip
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--ink-light-muted)]">
                      Actionable reminders to reduce standby draw and manage appliance schedules.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom home bar */}
          <div className="mx-auto mt-2.5 h-1 w-20 rounded-full bg-[#3A3F3B]" />
        </motion.div>
      </div>

      {/* Screen Switcher Controls */}
      <div className={`w-full ${compact ? 'max-w-xs' : 'max-w-sm'}`}>
        <p className="font-mono-tech text-[11px] tracking-wider text-[var(--ink-light-subtle)] uppercase">
          Interactive Screen Preview
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {SCREENS.map((item) => {
            const Icon = item.icon;
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                aria-pressed={active}
                className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-left transition ${
                  active
                    ? 'border-[var(--sage)] bg-[var(--sage-tint)] text-[var(--ink-light)]'
                    : 'border-[var(--charcoal-border)] bg-[var(--charcoal-deep)]/70 text-[var(--ink-light-muted)] hover:border-[var(--charcoal-border-strong)] hover:text-[var(--ink-light)]'
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    active ? 'text-[var(--sage-light)]' : 'text-[var(--ink-light-subtle)]'
                  }`}
                />
                <div>
                  <span className="block font-display text-xs font-semibold">{item.label}</span>
                  {!compact && (
                    <span className="mt-0.5 block text-[11px] leading-snug text-[var(--ink-light-subtle)]">
                      {item.subtitle}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        <p className="mt-3 font-mono-tech text-[10px] leading-relaxed text-[var(--placeholder-ink-light)]">
          Concept UI preview · Drop real Wattipid app screenshots in public/assets/projects/ and
          add paths in src/data/projects.ts.
        </p>
      </div>
    </div>
  );
}
