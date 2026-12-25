<script lang="ts">
  import { confirmThen } from '../lib/confirm.svelte'
  import PhotoPicker from '../lib/PhotoPicker.svelte'
  import { askDeleteDeck } from '../lib/removal'
  import { go, redirect } from '../lib/router.svelte'
  import {
    activeGame,
    clearDeckPhoto,
    findDeck,
    photos,
    save,
    setDeckPhoto,
    startGame,
  } from '../lib/store.svelte'
  import type { Card } from '../lib/types'
  import CardEditor from './CardEditor.svelte'

  let { id }: { id: string } = $props()

  const deck = $derived(findDeck(id))
  const running = $derived(activeGame(id))
  let editing = $state<{ card?: Card }>()

  $effect(() => {
    if (!deck) redirect('')
  })

  function rename(event: Event) {
    const input = event.currentTarget as HTMLInputElement
    if (!deck) return
    deck.name = input.value.trim() || deck.name
    input.value = deck.name
    save()
  }

  function removeCard(card: Card) {
    confirmThen({
      title: 'Supprimer la carte ?',
      detail: card.text,
      action: 'Supprimer',
      accept: () => {
        if (!deck) return
        deck.cards = deck.cards.filter((other) => other.id !== card.id)
        save()
      },
    })
  }

  function play() {
    if (deck) go('play/' + (running ?? startGame(deck)).id)
  }
</script>

{#if deck}
  <button class="ghost back" onclick={() => go('')}>‹ Accueil</button>
  <input class="title" type="text" value={deck.name} maxlength="40" onchange={rename} aria-label="Nom du deck" />

  <div class="stack">
    {#if deck.photo}
      <img class="cover" src={photos[deck.photo]} alt="" />
    {/if}
    <PhotoPicker
      label={deck.photo ? 'Changer l’image du deck' : 'Ajouter une image au deck'}
      onpick={(url) => deck && setDeckPhoto(deck, url)}
    />
    {#if deck.photo}
      <button class="ghost" onclick={() => deck && clearDeckPhoto(deck)}>Retirer l’image</button>
    {/if}
  </div>

  {#if running}
    <p class="muted">Une partie est en cours : vos changements compteront à la prochaine.</p>
  {/if}

  <ul class="list stack section">
    {#each deck.cards as card (card.id)}
      <li class="box row">
        {#if card.photo}
          <img class="thumb" src={photos[card.photo]} alt="" />
        {/if}
        <button class="ghost grow text" onclick={() => (editing = { card })}>{card.text}</button>
        <button class="ghost" onclick={() => removeCard(card)} aria-label="Supprimer {card.text}">✕</button>
      </li>
    {:else}
      <li class="muted">Aucune carte. Qu'est-ce qui sera forcément dit à table ?</li>
    {/each}
  </ul>

  <div class="stack section">
    <button onclick={() => (editing = {})}>+ Ajouter une carte</button>
    <button class="ghost" onclick={() => deck && askDeleteDeck(deck)}>Supprimer le deck</button>
  </div>

  <div class="dock">
    <button class="primary wide" onclick={play} disabled={!running && !deck.cards.length}>
      {running ? 'Reprendre la partie' : 'Commencer le bingo'}
    </button>
  </div>

  {#if editing}
    <CardEditor {deck} card={editing.card} onclose={() => (editing = undefined)} />
  {/if}
{/if}

<style>
  .back {
    padding-left: 0;
  }

  input.title {
    border-color: transparent;
    background: transparent;
    padding-left: 0;
    font-family: ui-serif, Georgia, serif;
    font-size: 1.7rem;
    font-weight: 700;
  }

  input.title:focus {
    border-color: var(--line);
    padding-left: 12px;
  }

  .cover {
    width: 100%;
    height: 140px;
    border-radius: 16px;
    object-fit: cover;
  }

  .text {
    padding: 0;
    color: var(--ink);
    text-align: left;
    overflow-wrap: anywhere;
  }
</style>
