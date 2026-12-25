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
    const question = pending.question
    pending.question = undefined
    question?.accept()
  }

  function cancel() {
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
  <Sheet title={pending.question.title} onclose={cancel}>
    <p class="muted">{pending.question.detail}</p>
    <div class="stack">
      {#if pending.question.final}
        <button class="wide" onclick={cancel}>Annuler</button>
      {/if}
      <button class="primary wide" onclick={accept}>{pending.question.action}</button>
    </div>
  </Sheet>
{/if}
