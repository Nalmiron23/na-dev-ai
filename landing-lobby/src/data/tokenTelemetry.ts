export type TelemetryChannelKey = 'openai' | 'anthropic' | 'other'

export type DailyUsage = {
  date: string
} & Record<TelemetryChannelKey, number>

/**
 * Update this array with live telemetry snapshots pulled from your providers.
 * Each entry represents total tokens spent per provider for a given day.
 * You can swap this for a JSON fetch or API call later as long as it resolves
 * to the same shape.
 */
export const tokenHistory: DailyUsage[] = [
  { date: '2025-12-26', openai: 32000, anthropic: 11500, other: 4000 },
  { date: '2025-12-27', openai: 28500, anthropic: 9800, other: 5100 },
  { date: '2025-12-28', openai: 35500, anthropic: 13200, other: 4700 },
  { date: '2025-12-29', openai: 30150, anthropic: 10100, other: 6200 },
  { date: '2025-12-30', openai: 42000, anthropic: 15800, other: 7200 },
  { date: '2025-12-31', openai: 38750, anthropic: 14300, other: 6800 },
  { date: '2026-01-01', openai: 45200, anthropic: 16800, other: 7500 },
  { date: '2026-01-02', openai: 39500, anthropic: 14900, other: 6900 },
  { date: '2026-01-03', openai: 43800, anthropic: 17200, other: 7200 },
]

export const telemetryDataNote = `
schema: {
  date: string (ISO),
  openai: number,
  anthropic: number,
  other: number
}

Replace the values manually or fetch them from a remote JSON endpoint and hydrate the chart with the same structure.
`
