import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('/api/coffees', () => {
  it('GET /api/coffees คืนรายการเมนูเป็น array (200)', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('POST สร้างเมนูใหม่ได้ 201 และนำ id ไป GET ได้ 200', async () => {
    const created = await sendJson('POST', '/api/coffees', {
      name: 'คาปูชิโนเย็น',
      price: 65,
      type: 'iced',
    })
    expect(created.status).toBe(201)
    const coffee = await created.json()
    expect(coffee).toMatchObject({
      name: 'คาปูชิโนเย็น',
      price: 65,
      type: 'iced',
      description: '',
      available: true,
    })

    const found = await app.request(`/api/coffees/${coffee.id}`)
    expect(found.status).toBe(200)

    const updated = await sendJson('PATCH', `/api/coffees/${coffee.id}`, {
      available: false,
    })
    expect(updated.status).toBe(200)
    expect(await updated.json()).toMatchObject({ available: false })

    const deleted = await app.request(`/api/coffees/${coffee.id}`, { method: 'DELETE' })
    expect(deleted.status).toBe(204)
  })

  it('POST ที่ข้อมูลไม่ครบได้ 400 และมี property error', async () => {
    const res = await sendJson('POST', '/api/coffees', { name: 'ไม่ครบ' })
    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('GET และ DELETE เมนูที่ไม่มีอยู่ได้ 404', async () => {
    const getRes = await app.request('/api/coffees/999')
    expect(getRes.status).toBe(404)
    expect(await getRes.json()).toHaveProperty('error')

    const delRes = await app.request('/api/coffees/999', { method: 'DELETE' })
    expect(delRes.status).toBe(404)
  })
})