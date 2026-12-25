function parse() {
  const [name = '', id = ''] = location.hash.slice(2).split('/')
  return { name, id }
}

export const route = $state(parse())

addEventListener('hashchange', () => {
  Object.assign(route, parse())
  scrollTo(0, 0)
})

export function go(path: string) {
  location.hash = '/' + path
}

export function redirect(path: string) {
  location.replace('#/' + path)
}
