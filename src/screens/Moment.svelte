<script lang="ts">
  import Favorite from '../lib/Favorite.svelte'
  import { time } from '../lib/stats'
  import { photos } from '../lib/store.svelte'
  import type { GameCard } from '../lib/types'

  let { card }: { card: GameCard } = $props()

  const comments = $derived(card.clicks.filter((click) => click.comment.trim()))
</script>

<article class="box stack">
  {#if card.photo}
    <img src={photos[card.photo]} alt="" />
  {/if}
  <div class="row">
    <h2 class="grow">{card.text}</h2>
    <strong>×{card.clicks.length}</strong>
  </div>
  {#each comments as click (click.id)}
    <p><small class="muted">{time(click.at)}</small> {click.comment}</p>
  {/each}
  <Favorite {card} />
</article>

<style>
  article {
    overflow-wrap: anywhere;
  }

  img {
    width: 100%;
    max-height: 32dvh;
    border-radius: 12px;
    object-fit: cover;
  }

  p {
    margin: 0;
  }
</style>
