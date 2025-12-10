import { useState } from 'react'
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from './api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

function App() {
  const [title, setTitle] = useState('')
  const queryClient = useQueryClient();

  const {data: todos, isLoading} = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  })

  const {mutate: addTodo} =useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    }
  })

  const {mutate: toggleTodoMutate} = useMutation({
    mutationFn: toggleTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    }
  })

  const {mutate: deleteTodoMutate} = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    }
  })


  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    await addTodo(title.trim())
    setTitle('')
  }

  const handleToggle = async (id: number) => {
    toggleTodoMutate(id)
  }

  const handleDelete = async (id: number) => {
    deleteTodoMutate(id)
  }

 
  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>Todo List</h1>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập việc cần làm..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Thêm</button>
      </form>

      {isLoading && <p>Đang tải...</p>}

      <ul style={{ listStyle: 'none', padding: 0, marginTop: 20 }}>
        {todos?.map((t) => (
          <li
            key={t.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 0',
              borderBottom: '1px solid #eee',
            }}
          >
            <span
              onClick={() => handleToggle(t.id)}
              style={{
                textDecoration: t.completed ? 'line-through' : 'none',
                cursor: 'pointer',
              }}
            >
              {t.title}
            </span>
            <button onClick={() => handleDelete(t.id)}>Xoá</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
