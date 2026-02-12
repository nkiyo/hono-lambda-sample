import { Hono } from 'hono'
import { handle } from 'hono/aws-lambda'

const app = new Hono()

app.get('/', (c) => {
  console.log("hello hono")
  return c.text('Hello 炎!')
})

export const handler = handle(app)
