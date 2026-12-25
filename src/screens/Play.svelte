<script lang="ts">
  import { confirmThen, confirmTwice } from '../lib/confirm.svelte'
  import { go, redirect } from '../lib/router.svelte'
  import { summary } from '../lib/stats'
  import {
    deleteGame,
    findGame,
    newId,
    photos,
    removeClick,
    save,
    toggleFavorite,
  } from '../lib/store.svelte'
  import type { Click, GameCard } from '../lib/types'
  import ClickSheet from './ClickSheet.svelte'

  const TOAST_MS = 6000

  let { id }: { id: string } = $props()

  const game = $derived(findGame(id))
  const stats = $derived(game && summary(game))
  let last = $state<{ card: GameCard; click: Click }>()
  let opened = $state<{ card: GameCard; focus?: string }>()
  let timer: number | undefined

  $effect(() => {
    if (!game) redirect('')
    else if (game.endedAt) redirect('results/' + game.id)
  })

  $effect(() => () => clearTimeout(timer))

  function count(card: GameCard) {
    card.clicks.push({ id: newId(), at: Date.now(), comment: '' })
    last = { card, click: card.clicks[card.clicks.length - 1] }
    navigator.vibrate?.(15)
    keepToast()
    save()
  }

  function keepToast() {
    clearTimeout(timer)
    timer = setTimeout(() => (last = undefined), TOAST_MS)
  }

  function star() {
    if (!last) return
    toggleFavorite(last.card)
    keepToast()
  }

  function undo() {
    if (!last) return
    removeClick(last.card, last.click.id)
    last = undefined
  }

  function detail() {
    if (!last) return
    opened = { card: last.card, focus: last.click.id }
    last = undefined
  }

  function finish() {
    confirmThen({
      title: 'Terminer le bingo ?',
      detail: 'Les compteurs seront figés et les résultats affichés.',
      action: 'Voir les résultats',
      accept: () => {
        if (!game) return
        game.endedAt = Date.now()
        save()
      },
    })
  }

  function abandon() {
    confirmTwice({
      title: 'Abandonner la partie ?',
      detail: 'Les clics, les précisions et les favoris de cette partie seront effacés.',
      action: 'Abandonner définitivement',
      accept: () => deleteGame(id),
    })
  }
</script>

{#if game && stats && !game.endedAt}
  <button class="ghost back" onclick={() => go('')}>‹ Accueil</button>
  <h1>{game.deckName}</h1>
  <p class="muted">{stats.checked} / {stats.total} cartes sorties · {stats.percent} %</p>
  <progress max={stats.total} value={stats.checked}></progress>
  <p class="muted hint">Touchez une carte pour compter, son compteur pour les précisions.</p>

  <ul class="list grid">
    {#each game.cards as card (card.id)}
      <li class={{ hit: card.clicks.length }}>
        <button class={["tile", { photo: card.photo }]} onclick={() => count(card)}>
          {#if card.photo}
            <img src={photos[card.photo]} alt="" />
          {/if}
          <span>{card.text}</span>
        </button>
        {#if card.clicks.length}
          <button class="badge" onclick={() => (opened = { card })} aria-label="Précisions : {card.text}">
            ×{card.clicks.length}
          </button>
        {/if}
        {#if card.favorite}
          <span class="star" aria-label="Favori">★</span>
        {/if}
      </li>
    {/each}
  </ul>

  <button class="ghost wide section" onclick={abandon}>Abandonner la partie</button>

  <div class="dock stack">
    {#if last}
      <div class="box stack toast" role="status">
        <span class="label">+1 · {last.card.text}</span>
        <div class="row">
          <button class="ghost" onclick={undo}>Annuler</button>
          <button class="grow" onclick={star} aria-pressed={!!last.card.favorite}>
            {last.card.favorite ? '★' : '☆'} Favori
          </button>
          <button class="grow" onclick={detail}>Préciser</button>
        </div>
      </div>
    {/if}
    <button class="primary wide" onclick={finish}>Terminer le bingo</button>
  </div>

  {#if opened}
    <ClickSheet card={opened.card} focus={opened.focus} onclose={() => (opened = undefined)} />
  {/if}
{/if}

<style>
  .back {
    padding-left: 0;
  }

  progress {
    width: 100%;
    height: 8px;
    accent-color: var(--accent);
  }

  .hint {
    font-size: 0.85rem;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
    gap: 8px;
  }

  li {
    position: relative;
    aspect-ratio: 3 / 4;
  }

  .tile {
    position: relative;
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    padding: 8px;
    overflow: hidden;
    border: 2px solid var(--line);
    border-radius: 14px;
    font-size: 0.9rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
    user-select: none;
    -webkit-user-select: none;
  }

  .tile:active {
    transform: scale(0.96);
  }

  .hit .tile {
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  .tile img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .tile span {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 5;
    line-clamp: 5;
  }

  .tile.photo {
    place-items: end stretch;
    padding: 0;
  }

  .tile.photo span {
    position: relative;
    padding: 20px 6px 6px;
    background: linear-gradient(transparent, rgb(20 12 8 / 0.85) 45%);
    color: #fff;
    -webkit-line-clamp: 3;
    line-clamp: 3;
  }

  .badge {
    position: absolute;
    top: 0;
    right: 0;
    min-width: 44px;
    padding: 0 8px;
    border: 2px solid #fff;
    border-radius: 0 14px 0 14px;
    background: var(--accent);
    color: #fff;
    font-weight: 700;
  }

  .star {
    position: absolute;
    top: 4px;
    left: 8px;
    color: #f0a81c;
    font-size: 1.3rem;
    text-shadow: 0 0 3px rgb(20 12 8 / 0.6);
    pointer-events: none;
  }

  .toast {
    box-shadow: 0 8px 24px rgb(40 28 20 / 0.18);
  }

  .label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
