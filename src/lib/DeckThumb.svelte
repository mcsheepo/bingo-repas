<script lang="ts">
  import { photos } from './store.svelte'

  let { name, photo }: { name: string; photo?: string } = $props()
</script>

{#if photo}
  <img class="thumb" src={photos[photo]} alt="" />
{:else}
  <span class="thumb letter" aria-hidden="true">{[...name][0]?.toUpperCase()}</span>
{/if}

<style>
  .letter {
    display: grid;
    place-items: center;
    background: var(--accent-soft);
    color: var(--accent);
    font-family: ui-serif, Georgia, serif;
    font-size: 1.5rem;
    font-weight: 700;
  }
</style>
