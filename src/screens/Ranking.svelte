<script lang="ts">
  import Favorite from '../lib/Favorite.svelte'
  import { time, type Ranked } from '../lib/stats'
  import { photos } from '../lib/store.svelte'

  let { entries }: { entries: Ranked[] } = $props()
</script>

<h2 class="section">Toutes les cartes</h2>
<ul class="list stack entries">
  {#each entries as { card } (card.id)}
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
      {#if card.clicks.length}
        <div class="mark"><Favorite {card} /></div>
      {/if}
    </li>
  {/each}
</ul>

<style>
  .entries {
    margin-top: 10px;
  }

  li {
    overflow-wrap: anywhere;
  }

  .never {
    opacity: 0.55;
  }

  p,
  .mark {
    margin: 8px 0 0;
  }
</style>
