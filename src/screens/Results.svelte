<script lang="ts">
  import { confirmThen } from '../lib/confirm.svelte'
  import { go, redirect } from '../lib/router.svelte'
  import { day, ranking, summary } from '../lib/stats'
  import { deleteGame, findGame } from '../lib/store.svelte'
  import Highlight from './Highlight.svelte'
  import Ranking from './Ranking.svelte'

  let { id }: { id: string } = $props()

  const game = $derived(findGame(id))
  const stats = $derived(game && summary(game))
  const ranked = $derived(game ? ranking(game.cards) : [])
  const podium = $derived(ranked.filter(({ card }) => card.clicks.length).slice(0, 3).reverse())
  let step = $state(0)

  const lastStep = $derived(podium.length + 1)

  $effect(() => {
    if (!game?.endedAt) redirect('')
  })

  function remove() {
    confirmThen({
      title: 'Supprimer cette partie ?',
      detail: 'Ses résultats, ses précisions et ses favoris seront perdus.',
      action: 'Supprimer',
      accept: () => deleteGame(id),
    })
  }
</script>

{#if game && stats}
  <button class="ghost back" onclick={() => go('')}>‹ Accueil</button>
  <h1>{game.deckName}</h1>
  <p class="muted">{day(game.startedAt)}</p>

  {#key step}
    <div class="slide">
      {#if step === 0}
        <section class="score">
          <strong>{stats.percent} %</strong>
          <p>{stats.checked} carte{stats.checked > 1 ? 's' : ''} sur {stats.total} au moins une fois</p>
          <p class="muted">{stats.clicks} clic{stats.clicks > 1 ? 's' : ''} au total</p>
        </section>
      {:else if step < lastStep}
        <Highlight entry={podium[step - 1]} />
      {:else}
        <Ranking entries={ranked} />
        <button class="ghost wide section" onclick={remove}>Supprimer cette partie</button>
      {/if}
    </div>
  {/key}

  <div class="dock row">
    {#if step > 0}
      <button onclick={() => (step -= 1)}>Retour</button>
    {/if}
    {#if step < lastStep}
      <button class="primary grow" onclick={() => (step += 1)}>
        {step === 0 ? 'Lancer le rewind' : 'Suivant'}
      </button>
    {:else}
      <button class="primary grow" onclick={() => (step = 0)}>Revoir le rewind</button>
    {/if}
  </div>
{/if}

<style>
  .back {
    padding-left: 0;
  }

  .slide {
    animation: rise 0.35s ease-out;
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide {
      animation: none;
    }
  }

  .score {
    padding: 48px 0;
    text-align: center;
  }

  .score strong {
    color: var(--accent);
    font-family: ui-serif, Georgia, serif;
    font-size: 5.5rem;
    line-height: 1;
  }
</style>
