export type Card = {
  id: string
  text: string
  photo?: string
}

export type Deck = {
  id: string
  name: string
  photo?: string
  cards: Card[]
}

export type Click = {
  id: string
  at: number
  comment: string
}

export type GameCard = Card & {
  clicks: Click[]
  favorite?: boolean
  note?: string
}

export type Game = {
  id: string
  deckId: string
  deckName: string
  startedAt: number
  endedAt?: number
  cards: GameCard[]
}

export type Data = {
  decks: Deck[]
  games: Game[]
}
