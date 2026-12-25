type Question = {
  title: string
  detail: string
  action: string
  accept: () => void
  final?: boolean
}

export const pending = $state<{ question?: Question }>({})

export function confirmThen(question: Question) {
  pending.question = question
}

export function confirmTwice(question: Question) {
  const last = () =>
    confirmThen({
      ...question,
      title: 'Confirmation définitive',
      detail: `Cette suppression est irréversible. ${question.detail}`,
      final: true,
    })
  confirmThen({ ...question, action: 'Continuer', accept: last })
}
