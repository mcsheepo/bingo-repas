import { confirmTwice } from './confirm.svelte'
import { day } from './stats'
import { deleteDeck, deleteGame } from './store.svelte'
import type { Deck, Game } from './types'

export function askDeleteDeck(deck: Deck) {
  confirmTwice({
    title: `Supprimer le deck « ${deck.name} » ?`,
    detail: 'Ses cartes seront perdues. Les parties déjà jouées restent dans l’historique.',
    action: 'Supprimer définitivement',
    accept: () => deleteDeck(deck.id),
  })
}

export function askDeleteGame(game: Game) {
  confirmTwice({
    title: `Supprimer la partie du ${day(game.startedAt)} ?`,
    detail: `« ${game.deckName} » : résultats, précisions et favoris seront perdus.`,
    action: 'Supprimer définitivement',
    accept: () => deleteGame(game.id),
  })
}
