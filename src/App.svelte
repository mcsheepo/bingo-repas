<script lang="ts">
  import { pending } from './lib/confirm.svelte'
  import { route } from './lib/router.svelte'
  import Sheet from './lib/Sheet.svelte'
  import { load, status } from './lib/store.svelte'
  import Deck from './screens/Deck.svelte'
  import Favorites from './screens/Favorites.svelte'
  import Home from './screens/Home.svelte'
  import Play from './screens/Play.svelte'
  import Results from './screens/Results.svelte'

  load()

  function accept() {
    pending.question?.accept()
    pending.question = undefined
  }
</script>

<main>
  {#if status.error}
    <p class="error" role="alert">{status.error}</p>
  {/if}

  {#if status.ready}
    {#key route.id}
      {#if route.name === 'deck'}
        <Deck id={route.id} />
      {:else if route.name === 'play'}
        <Play id={route.id} />
      {:else if route.name === 'results'}
        <Results id={route.id} />
      {:else if route.name === 'favorites'}
        <Favorites />
      {:else}
        <Home />
      {/if}
    {/key}
  {/if}
</main>

{#if pending.question}
  <Sheet title={pending.question.title} onclose={() => (pending.question = undefined)}>
    <p class="muted">{pending.question.detail}</p>
    <button class="primary wide" onclick={accept}>{pending.question.action}</button>
  </Sheet>
{/if}
