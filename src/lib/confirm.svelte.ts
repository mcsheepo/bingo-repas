type Question = {
  title: string
  detail: string
  action: string
  accept: () => void
}

export const pending = $state<{ question?: Question }>({})

export function confirmThen(question: Question) {
  pending.question = question
}
