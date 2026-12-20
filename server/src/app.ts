import { Hono } from 'hono'

type CoffeeType = 'hot' | 'iced' | 'frappe'

interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

const coffees: Coffee[] = [
  {
    id: 1,
    name: 'เอสเพรสโซร้อน',
    price: 55,
    type: 'hot',
    description: 'เข้มข้น หอมกลิ่นกาแฟคั่วสด',
    available: true,
  },
  {
    id: 2,
    name: 'อเมริกาโนเย็น',
    price: 60,
    type: 'iced',
    description: 'สดชื่น ดื่มง่าย ไม่หวาน',
    available: true,
  },
  {
    id: 3,
    name: 'มอคค่าปั่น',
    price: 75,
    type: 'frappe',
    description: 'กาแฟผสมช็อกโกแลตปั่นละเอียด',
    available: true,
  },
]
let nextId = 4

export const app = new Hono()
  .get('/api/coffees', (c) => c.json(coffees))

  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนู' }, 404)
    return c.json(coffee)
  })

  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()
    if (!body.name || typeof body.price !== 'number' || !body.type) {
      return c.json({ error: 'กรุณาส่ง name, price (ตัวเลข) และ type' }, 400)
    }

    const coffee: Coffee = {
      id: nextId++,
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    }
    coffees.push(coffee)
    return c.json(coffee, 201)
  })

  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนู' }, 404)

    const body = await c.req.json<Partial<Coffee>>()
    if (body.name !== undefined) coffee.name = body.name
    if (body.price !== undefined) coffee.price = body.price
    if (body.type !== undefined) coffee.type = body.type
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available

    return c.json(coffee)
  })

  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = coffees.findIndex((item) => item.id === id)
    if (index === -1) return c.json({ error: 'ไม่พบเมนู' }, 404)
    coffees.splice(index, 1)
    return c.body(null, 204)
  })

export type AppType = typeof app