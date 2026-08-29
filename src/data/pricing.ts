export type PlanId = 'free' | 'essential' | 'premium'

export interface Plan {
  id: PlanId
  /** USD, charged once per invitation. 0 is shown as "Free". */
  price: number
  featured: boolean
}

export const PLANS: readonly Plan[] = [
  { id: 'free', price: 0, featured: false },
  { id: 'essential', price: 29, featured: true },
  { id: 'premium', price: 79, featured: false },
]
