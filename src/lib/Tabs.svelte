<script lang="ts">
  import { go } from './router.svelte'

  let { current }: { current: '' | 'favorites' } = $props()

  const tabs = [
    { path: '', label: 'Accueil' },
    { path: 'favorites', label: '★ Favoris' },
  ] as const
</script>

<nav>
  {#each tabs as tab (tab.path)}
    <button class="ghost" aria-current={current === tab.path ? 'page' : undefined} onclick={() => go(tab.path)}>
      {tab.label}
    </button>
  {/each}
</nav>

<style>
  nav {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 560px;
    margin: 0 auto;
    padding: 6px 12px calc(env(safe-area-inset-bottom) + 6px);
    border-top: 1px solid var(--line);
    background: var(--surface);
  }

  button[aria-current='page'] {
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 600;
  }
</style>
