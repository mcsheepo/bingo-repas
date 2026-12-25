import type { Game, GameCard } from './types'

export type Ranked = { card: GameCard; rank: number }

export function summary(game: Game) {
  const total = game.cards.length
  const checked = game.cards.filter((card) => card.clicks.length > 0).length
  const clicks = game.cards.reduce((sum, card) => sum + card.clicks.length, 0)
  const percent = total ? Math.floor((checked / total) * 100) : 0
  return { total, checked, clicks, percent }
}

export function ranking(cards: GameCard[]): Ranked[] {
  const sorted = [...cards].sort((a, b) => b.clicks.length - a.clicks.length)
  return sorted.map((card) => ({
    card,
    rank: 1 + sorted.filter((other) => other.clicks.length > card.clicks.length).length,
  }))
}

export const time = (at: number) =>
  new Date(at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

export const day = (at: number) =>
  new Date(at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
