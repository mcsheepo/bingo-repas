<script lang="ts">
  import type { Snippet } from 'svelte'

  let { title, onclose, children }: { title: string; onclose: () => void; children: Snippet } = $props()

  function open(dialog: HTMLDialogElement) {
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-focus]')?.focus()
    return () => dialog.close()
  }

  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) onclose()
  }

  function cancel(event: Event) {
    event.preventDefault()
    onclose()
  }
</script>

<dialog {@attach open} onclick={closeOnBackdrop} oncancel={cancel}>
  <div class="sheet">
    <header>
      <h2>{title}</h2>
      <button class="ghost" onclick={onclose}>Fermer</button>
    </header>
    {@render children()}
  </div>
</dialog>

<style>
  dialog {
    width: min(100% - 24px, 440px);
    max-height: 80dvh;
    margin: calc(env(safe-area-inset-top) + 12px) auto auto;
    padding: 0;
    border: 0;
    border-radius: 20px;
    background: var(--surface);
    color: var(--ink);
    box-shadow: 0 20px 60px rgb(40 28 20 / 0.3);
  }

  dialog::backdrop {
    background: rgb(40 28 20 / 0.45);
  }

  .sheet {
    padding: 16px;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }
</style>
