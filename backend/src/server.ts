// backend/src/server.ts
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serve } from '@hono/node-server'
import { prisma } from './prisma'

const app = new Hono()

app.use('*', cors())

app.get('/health', (c) => c.json({ ok: true }))

app.get('/todos', async (c) => {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return c.json(todos)
})

app.post('/todos', async (c) => {
  const body = await c.req.json<{ title: string }>()
  if (!body.title) return c.json({ error: 'title is required' }, 400)

  const todo = await prisma.todo.create({
    data: { title: body.title },
  })
  return c.json(todo, 201)
})

app.patch('/todos/:id/toggle', async (c) => {
  const id = Number(c.req.param('id'))
  const todo = await prisma.todo.findUnique({ where: { id } })
  if (!todo) return c.json({ error: 'Todo not found' }, 404)

  const updated = await prisma.todo.update({
    where: { id },
    data: { completed: !todo.completed },
  })
  return c.json(updated)
})

app.delete('/todos/:id', async (c) => {
  const id = Number(c.req.param('id'))
  await prisma.todo.delete({ where: { id } })
  return c.json({ ok: true })
})

const port = Number(process.env.PORT) || 4000

serve({
  fetch: app.fetch,
  port,
})

console.log(`API running on http://localhost:${port}`)
