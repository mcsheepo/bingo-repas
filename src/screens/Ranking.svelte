<script lang="ts">
  import { time, type Ranked } from '../lib/stats'
  import { photos } from '../lib/store.svelte'

  let { cards }: { cards: Ranked[] } = $props()
</script>

<h2 class="section">Toutes les cartes</h2>
<ul class="list stack">
  {#each cards as card (card.id)}
    <li class={["box", { never: !card.clicks.length }]}>
      <div class="row">
        {#if card.photo}
          <img class="thumb" src={photos[card.photo]} alt="" />
        {/if}
        <span class="grow">{card.text}</span>
        <strong>{card.clicks.length ? `×${card.clicks.length}` : 'Jamais'}</strong>
      </div>
      {#each card.clicks.filter((click) => click.comment.trim()) as click (click.id)}
        <p><small class="muted">{time(click.at)}</small> {click.comment}</p>
      {/each}
    </li>
  {/each}
</ul>

<style>
  li {
    overflow-wrap: anywhere;
  }

  .never {
    opacity: 0.55;
  }

  p {
    margin: 8px 0 0;
  }
</style>
