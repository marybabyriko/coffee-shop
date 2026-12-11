import type { Coffee } from './coffee.ts'

export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((item) => item.available)
}

export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((item) => item.id === id)
}

export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const coffee = findCoffee(menu, id)
    if (!coffee) {
      throw new Error(`ไม่มีเมนู id ${id}`)
    }
    if (!coffee.available) {
      throw new Error(`${coffee.name} หมดชั่วคราว`)
    }
    total += coffee.price
  }
  return total
}

export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (findCoffee(menu, coffee.id)) {
    throw new Error(`id ${coffee.id} ซ้ำ`)
  }
  menu.push(coffee)
}

export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((item) => item.id === id)
  if (index === -1) {
    return false
  }
  menu.splice(index, 1)
  return true
}

export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) {
    return 0
  }
  const sum = menu.reduce((acc, item) => acc + item.price, 0)
  return sum / menu.length
}