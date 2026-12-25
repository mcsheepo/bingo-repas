<script lang="ts">
  import { save, toggleFavorite } from './store.svelte'
  import type { GameCard } from './types'

  let { card }: { card: GameCard } = $props()
</script>

<div class="stack">
  <button type="button" class={{ on: card.favorite }} aria-pressed={!!card.favorite} onclick={() => toggleFavorite(card)}>
    {card.favorite ? '★ Dans les favoris' : '☆ Ajouter aux favoris'}
  </button>
  {#if card.favorite}
    <textarea
      bind:value={card.note}
      oninput={save}
      maxlength="300"
      rows="2"
      aria-label="Commentaire du favori"
      placeholder="Pourquoi c'est un temps fort ? (facultatif)"
    ></textarea>
  {/if}
</div>

<style>
  .on {
    border-color: #e0a526;
    background: #fdf3da;
    font-weight: 600;
  }
</style>
