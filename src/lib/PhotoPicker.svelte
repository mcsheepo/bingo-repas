<script lang="ts">
  import { compress } from './image'

  let {
    label,
    onpick,
    busy = $bindable(false),
  }: { label: string; onpick: (url: string) => void; busy?: boolean } = $props()

  let problem = $state('')

  async function pick(event: Event) {
    const input = event.currentTarget as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    busy = true
    problem = ''
    try {
      onpick(await compress(file))
    } catch {
      problem = 'Cette image ne peut pas être lue. Essayez-en une autre.'
    }
    busy = false
  }
</script>

<label>
  {label}
  <input type="file" accept="image/*" onchange={pick} />
</label>

{#if problem}
  <p class="error">{problem}</p>
{/if}

<style>
  label {
    display: grid;
    place-items: center;
    min-height: 44px;
    border: 1px dashed var(--line);
    border-radius: 12px;
    cursor: pointer;
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  p {
    margin: 0;
  }
</style>
