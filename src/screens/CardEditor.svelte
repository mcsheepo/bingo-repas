<script lang="ts">
  import { compress } from '../lib/image'
  import Sheet from '../lib/Sheet.svelte'
  import { addPhoto, newId, photos, save } from '../lib/store.svelte'
  import type { Card, Deck } from '../lib/types'

  let { deck, card, onclose }: { deck: Deck; card?: Card; onclose: () => void } = $props()

  const initial = () => ({ text: card?.text ?? '', photo: card?.photo })
  let text = $state(initial().text)
  let kept = $state(initial().photo)
  let picked = $state('')
  let problem = $state('')
  let busy = $state(false)
  let added = $state(0)

  const preview = $derived(picked || (kept ? photos[kept] : ''))

  async function pick(event: Event) {
    const input = event.currentTarget as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    busy = true
    problem = ''
    try {
      picked = await compress(file)
    } catch {
      problem = 'Cette image ne peut pas être lue. Essayez-en une autre.'
    }
    busy = false
  }

  function clearPhoto() {
    picked = ''
    kept = undefined
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault()
    if (!text.trim() || busy) return
    busy = true
    const photo = picked ? await addPhoto(picked) : kept
    store({ id: card?.id ?? newId(), text: text.trim(), photo })
    busy = false
    if (card) onclose()
    else reset()
  }

  function store(next: Card) {
    const index = deck.cards.findIndex((other) => other.id === next.id)
    if (index < 0) deck.cards.push(next)
    else deck.cards[index] = next
    save()
  }

  function reset() {
    text = ''
    clearPhoto()
    added += 1
  }
</script>

<Sheet title={card ? 'Modifier la carte' : 'Nouvelle carte'} {onclose}>
  <form class="stack" onsubmit={submit}>
    <textarea bind:value={text} maxlength="80" rows="2" placeholder="« Et les amours, alors ? »"></textarea>

    {#if preview}
      <img class="preview" src={preview} alt="Aperçu" />
      <button type="button" class="ghost" onclick={clearPhoto}>Retirer la photo</button>
    {/if}

    <label class="picker">
      {preview ? 'Changer la photo' : 'Ajouter une photo'}
      <input type="file" accept="image/*" onchange={pick} />
    </label>

    {#if problem}
      <p class="error">{problem}</p>
    {/if}

    <button class="primary" type="submit" disabled={!text.trim() || busy}>
      {card ? 'Enregistrer' : 'Ajouter la carte'}
    </button>
    {#if added}
      <p class="muted" role="status">{added} carte{added > 1 ? 's ajoutées' : ' ajoutée'}.</p>
    {/if}
  </form>
</Sheet>

<style>
  .preview {
    width: 100%;
    max-height: 30dvh;
    border-radius: 12px;
    object-fit: contain;
  }

  .picker {
    display: grid;
    place-items: center;
    min-height: 44px;
    border: 1px dashed var(--line);
    border-radius: 12px;
    cursor: pointer;
  }

  .picker input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  p {
    margin: 0;
  }
</style>
