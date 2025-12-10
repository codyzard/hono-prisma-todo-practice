const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export type Todo = {
  id: number
  title: string
  completed: boolean
  createdAt: string
}

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_BASE}/todos`)
  return res.json()
}

export async function createTodo(title: string): Promise<Todo> {
  const res = await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  return res.json()
}

export async function toggleTodo(id: number): Promise<Todo> {
  const res = await fetch(`${API_BASE}/todos/${id}/toggle`, {
    method: 'PATCH',
  })
  return res.json()
}

export async function deleteTodo(id: number): Promise<void> {
  await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' })
}
