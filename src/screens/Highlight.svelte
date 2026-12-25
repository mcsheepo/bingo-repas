<script lang="ts">
  import { time, type Ranked } from '../lib/stats'
  import { photos } from '../lib/store.svelte'

  let { card }: { card: Ranked } = $props()

  const notes = $derived(card.clicks.filter((click) => click.comment.trim()))
</script>

<article class="box highlight">
  <p class="rank">N° {card.rank}</p>
  {#if card.photo}
    <img src={photos[card.photo]} alt="" />
  {/if}
  <h2>{card.text}</h2>
  <p class="count">{card.clicks.length} fois</p>
  <ul class="list stack">
    {#each notes as click (click.id)}
      <li><small class="muted">{time(click.at)}</small> {click.comment}</li>
    {/each}
  </ul>
</article>

<style>
  .highlight {
    text-align: center;
    overflow-wrap: anywhere;
  }

  img {
    width: 100%;
    max-height: 36dvh;
    border-radius: 12px;
    object-fit: cover;
  }

  .rank {
    color: var(--muted);
    font-weight: 600;
  }

  .count {
    color: var(--accent);
    font-size: 2rem;
    font-weight: 700;
    margin: 8px 0;
  }

  li {
    text-align: left;
  }
</style>
