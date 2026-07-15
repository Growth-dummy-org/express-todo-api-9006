// Node/Express + TypeScript todo API (build variant 4)

export interface Todo {
  id: number
  name: string
  archived?: string
}

const items: Todo[] = []
let seq = 0

export function all(): Todo[] {
  return items
}

export function add(name: string): Todo {
  const item: Todo = { id: ++seq, name }
  items.push(item)
  return item
}
