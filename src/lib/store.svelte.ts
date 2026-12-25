import * as db from './db'
import type { Card, Data, Deck, Game, GameCard } from './types'

export const data = $state<Data>({ decks: [], games: [] })
export const photos = $state<Record<string, string>>({})
export const status = $state({ ready: false, error: '' })

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export async function load() {
  try {
    const saved = await db.readData()
    if (saved) Object.assign(data, saved)
    await loadPhotos()
    status.ready = true
    void navigator.storage?.persist?.()
  } catch {
    status.error = 'Impossible de lire les données. En navigation privée, le stockage est bloqué.'
  }
}

async function loadPhotos() {
  const used = usedPhotoIds()
  for (const key of await db.readPhotoIds()) {
    const id = String(key)
    if (used.has(id)) photos[id] = await db.readPhoto(id)
    else await db.removePhoto(id)
  }
}

function usedPhotoIds() {
  const cards: Card[] = [...data.decks, ...data.games].flatMap((owner) => owner.cards)
  return new Set([...data.decks, ...cards].flatMap((item) => item.photo ?? []))
}

export function save() {
  db.writeData($state.snapshot(data)).catch(reportSaveError)
}

function reportSaveError() {
  status.error = 'Enregistrement impossible : le stockage du téléphone est peut-être plein.'
}

export async function addPhoto(url: string) {
  const id = newId()
  photos[id] = url
  await db.writePhoto(id, url).catch(reportSaveError)
  return id
}

export const findDeck = (id: string) => data.decks.find((deck) => deck.id === id)

export const findGame = (id: string) => data.games.find((game) => game.id === id)

export const activeGame = (deckId: string) =>
  data.games.find((game) => game.deckId === deckId && !game.endedAt)

export function createDeck(name: string) {
  const deck: Deck = { id: newId(), name, cards: [] }
  data.decks.push(deck)
  save()
  return deck
}

export function deleteDeck(id: string) {
  data.decks = data.decks.filter((deck) => deck.id !== id)
  save()
}

export function startGame(deck: Deck) {
  const game: Game = {
    id: newId(),
    deckId: deck.id,
    deckName: deck.name,
    startedAt: Date.now(),
    cards: $state.snapshot(deck.cards).map((card) => ({ ...card, clicks: [] })),
  }
  data.games.push(game)
  save()
  return game
}

export function deleteGame(id: string) {
  data.games = data.games.filter((game) => game.id !== id)
  save()
}

export function removeClick(card: GameCard, clickId: string) {
  card.clicks = card.clicks.filter((click) => click.id !== clickId)
  if (!card.clicks.length) card.favorite = false
  save()
}

export function toggleFavorite(card: GameCard) {
  card.favorite = !card.favorite
  save()
}

export async function setDeckPhoto(deck: Deck, url: string) {
  deck.photo = await addPhoto(url)
  save()
}

export function clearDeckPhoto(deck: Deck) {
  delete deck.photo
  save()
}
