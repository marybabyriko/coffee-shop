import type { Coffee, CoffeeType } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'

export class CoffeeMenu {
  #items: Coffee[]

  constructor(items: Coffee[]) {
    this.#items = [...items]
  }

  get count(): number {
    return this.#items.length
  }

  listAvailable(): Coffee[] {
    return listAvailable(this.#items)
  }

  listByType(type: CoffeeType): Coffee[] {
    return this.#items.filter((item) => item.type === type)
  }

  findById(id: number): Coffee | undefined {
    return findCoffee(this.#items, id)
  }

  add(coffee: Coffee): void {
    addCoffee(this.#items, coffee)
  }

  remove(id: number): boolean {
    return removeCoffee(this.#items, id)
  }

  orderTotal(ids: number[]): number {
    return orderTotal(this.#items, ids)
  }

  averagePrice(): number {
    return averagePrice(this.#items)
  }
}