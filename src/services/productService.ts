import { products } from '../data/products.ts'
import type { ProductService } from './contracts.ts'

export const mockProductService: ProductService = {
  async list() {
    return products
  },
  async get(id) {
    return products.find((item) => item.id === id) ?? null
  },
}
