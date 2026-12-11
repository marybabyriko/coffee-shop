import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  addCoffee,
  averagePrice,
  findCoffee,
  listAvailable,
  orderTotal,
  removeCoffee,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

function formatCoffeeLine(coffee: Coffee): string {
  const status = coffee.available ? '' : ' (หมด)'
  return `  ${coffee.id}. ${coffee.name.padEnd(11)} ${coffee.type.padEnd(6)} ${coffee.price} บาท${status}`
}

console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')
const menuCopy: Coffee[] = initialMenu.map((item) => ({ ...item }))

console.log('เมนูที่พร้อมขาย:')
for (const item of listAvailable(menuCopy)) {
  console.log(formatCoffeeLine(item))
}

const found2 = findCoffee(menuCopy, 2)
console.log(`ค้นหา id 2: ${found2 ? found2.name : 'ไม่พบ'}`)

const found9 = findCoffee(menuCopy, 9)
console.log(`ค้นหา id 9: ${found9 ? found9.name : 'ไม่พบ'}`)

for (const ids of [[1, 2, 2], [3], [9]]) {
  try {
    const total = orderTotal(menuCopy, ids)
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ${total} บาท`)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ไม่สำเร็จ - ${message}`)
  }
}

const matcha: Coffee = {
  id: 6,
  name: 'Matcha',
  price: 75,
  type: 'frappe',
  available: true,
}

try {
  addCoffee(menuCopy, matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch (err) {
  const message = err instanceof Error ? err.message : String(err)
  console.log(`เพิ่ม Matcha: ไม่สำเร็จ - ${message}`)
}

try {
  addCoffee(menuCopy, matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (err) {
  const message = err instanceof Error ? err.message : String(err)
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${message}`)
}

const removed1 = removeCoffee(menuCopy, 1)
const removed1Again = removeCoffee(menuCopy, 1)
console.log(`ลบ id 1: ${removed1} | ลบ id 1 ซ้ำ: ${removed1Again}`)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
for (const item of menuCopy) {
  console.log(formatCoffeeLine(item))
}

console.log(`ราคาเฉลี่ย: ${averagePrice(menuCopy).toFixed(2)} บาท`)



console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const coffeeMenu = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
for (const item of coffeeMenu.listAvailable()) {
  console.log(formatCoffeeLine(item))
}

console.log('เมนูแบบเย็น:')
for (const item of coffeeMenu.listByType('iced')) {
  console.log(formatCoffeeLine(item))
}

const classFound4 = coffeeMenu.findById(4)
console.log(`ค้นหา id 4: ${classFound4 ? classFound4.name : 'ไม่พบ'}`)

const classFound9 = coffeeMenu.findById(9)
console.log(`ค้นหา id 9: ${classFound9 ? classFound9.name : 'ไม่พบ'}`)

for (const ids of [
  [2, 4, 4],
  [3, 9],
]) {
  try {
    const total = coffeeMenu.orderTotal(ids)
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ${total} บาท`)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ไม่สำเร็จ - ${message}`)
  }
}

try {
  coffeeMenu.add(matcha)
  console.log(`เพิ่ม Matcha: สำเร็จ มี ${coffeeMenu.count} เมนู`)
} catch (err) {
  const message = err instanceof Error ? err.message : String(err)
  console.log(`เพิ่ม Matcha: ไม่สำเร็จ - ${message}`)
}

try {
  coffeeMenu.add(matcha)
  console.log(`เพิ่ม Matcha ซ้ำ: สำเร็จ มี ${coffeeMenu.count} เมนู`)
} catch (err) {
  const message = err instanceof Error ? err.message : String(err)
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${message}`)
}

const removed3 = coffeeMenu.remove(3)
const removed3Again = coffeeMenu.remove(3)
console.log(`ลบ id 3: ${removed3} | ลบ id 3 ซ้ำ: ${removed3Again} | เหลือ ${coffeeMenu.count} เมนู`)

console.log(`ราคาเฉลี่ย: ${coffeeMenu.averagePrice().toFixed(2)} บาท`)
console.log(`initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`)