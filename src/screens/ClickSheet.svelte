<script lang="ts">
  import Favorite from '../lib/Favorite.svelte'
  import Sheet from '../lib/Sheet.svelte'
  import { time } from '../lib/stats'
  import { removeClick, save } from '../lib/store.svelte'
  import type { GameCard } from '../lib/types'

  let { card, focus, onclose }: { card: GameCard; focus?: string; onclose: () => void } = $props()

  function remove(id: string) {
    removeClick(card, id)
    if (!card.clicks.length) onclose()
  }

  function submit(event: SubmitEvent) {
    event.preventDefault()
    onclose()
  }
</script>

<Sheet title={card.text} {onclose}>
  <form class="stack" onsubmit={submit}>
    {#each card.clicks as click (click.id)}
      <div class="row">
        <small class="muted">{time(click.at)}</small>
        <input
          class="grow"
          type="text"
          bind:value={click.comment}
          oninput={save}
          maxlength="200"
          placeholder="Qui ? Comment ? (facultatif)"
          enterkeyhint="done"
          data-focus={click.id === focus ? '' : undefined}
        />
        <button type="button" class="ghost" onclick={() => remove(click.id)} aria-label="Retirer ce clic">✕</button>
      </div>
    {/each}
    <Favorite {card} />
    <button class="primary" type="submit">OK</button>
  </form>
</Sheet>
