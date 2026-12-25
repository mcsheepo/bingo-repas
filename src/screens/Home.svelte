<script lang="ts">
  import { go } from '../lib/router.svelte'
  import { day, summary } from '../lib/stats'
  import { createDeck, data } from '../lib/store.svelte'
  import Tabs from '../lib/Tabs.svelte'

  let name = $state('')

  const running = $derived(data.games.filter((game) => !game.endedAt))
  const finished = $derived(data.games.filter((game) => game.endedAt).reverse())

  function create(event: SubmitEvent) {
    event.preventDefault()
    if (!name.trim()) return
    go('deck/' + createDeck(name.trim()).id)
  }

  const plural = (count: number) => `${count} carte${count > 1 ? 's' : ''}`
</script>

<h1>Bingo de table</h1>
<p class="muted">Prédisez avant le repas, cochez pendant, revivez après.</p>

{#if running.length}
  <section class="stack section">
    <h2>En cours</h2>
    {#each running as game (game.id)}
      <button class="primary" onclick={() => go('play/' + game.id)}>
        Reprendre « {game.deckName} » · {summary(game).percent} %
      </button>
    {/each}
  </section>
{/if}

<section class="stack section">
  <h2>Mes decks</h2>
  {#each data.decks as deck (deck.id)}
    <button class="box row entry" onclick={() => go('deck/' + deck.id)}>
      <span class="grow">{deck.name}</span>
      <span class="muted">{plural(deck.cards.length)}</span>
    </button>
  {:else}
    <p class="muted">Aucun deck pour l'instant. Créez le premier, par exemple « Belle-famille ».</p>
  {/each}

  <form class="row" onsubmit={create}>
    <input class="grow" type="text" bind:value={name} maxlength="40" placeholder="Nom du nouveau deck" />
    <button class="primary" type="submit" disabled={!name.trim()}>Créer</button>
  </form>
</section>

{#if finished.length}
  <section class="stack section">
    <h2>Parties terminées</h2>
    {#each finished as game (game.id)}
      <button class="box row entry" onclick={() => go('results/' + game.id)}>
        <span class="grow">
          {game.deckName}<br />
          <small class="muted">{day(game.startedAt)}</small>
        </span>
        <strong>{summary(game).percent} %</strong>
      </button>
    {/each}
  </section>
{/if}

<Tabs current="" />

<style>
  .entry {
    min-height: 56px;
    text-align: left;
    overflow-wrap: anywhere;
  }
</style>
