<script lang="ts">
  import { go } from '../lib/router.svelte'
  import { day, summary } from '../lib/stats'
  import { data } from '../lib/store.svelte'
  import Tabs from '../lib/Tabs.svelte'
  import Moment from './Moment.svelte'

  let order = $state<'recent' | 'best'>('recent')

  const meals = $derived(
    data.games
      .map((game) => ({
        game,
        percent: summary(game).percent,
        moments: game.cards.filter((card) => card.favorite),
      }))
      .filter((meal) => meal.moments.length)
      .sort((a, b) =>
        order === 'best' && a.percent !== b.percent ? b.percent - a.percent : b.game.startedAt - a.game.startedAt,
      ),
  )
</script>

<h1>Favoris</h1>
<p class="muted">Les temps forts de vos repas.</p>

{#if meals.length > 1}
  <div class="row">
    <button class="grow" aria-pressed={order === 'recent'} onclick={() => (order = 'recent')}>Plus récents</button>
    <button class="grow" aria-pressed={order === 'best'} onclick={() => (order = 'best')}>Meilleurs scores</button>
  </div>
{/if}

{#each meals as { game, percent, moments } (game.id)}
  <section class="stack section">
    <button class="ghost row meal" onclick={() => go((game.endedAt ? 'results/' : 'play/') + game.id)}>
      <span class="grow">
        <strong>{game.deckName}</strong><br />
        <small class="muted">{day(game.startedAt)} · {game.endedAt ? `${percent} %` : 'en cours'}</small>
      </span>
      <span class="muted">›</span>
    </button>
    {#each moments as card (card.id)}
      <Moment {card} />
    {/each}
  </section>
{:else}
  <p class="muted section">
    Aucun favori pour l'instant. Touchez « ☆ Favori » pendant une partie, ou depuis ses résultats.
  </p>
{/each}

<Tabs current="favorites" />

<style>
  button[aria-pressed='true'] {
    border-color: var(--accent);
    background: var(--accent-soft);
    color: var(--accent);
  }

  .meal {
    min-height: 52px;
    padding: 0;
    color: var(--ink);
    text-align: left;
    overflow-wrap: anywhere;
  }
</style>
