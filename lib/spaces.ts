// The 48 spaces: one table, shared with the page, so the price shown is the price charged.
import { PLOTS, TERMS as TABLE, totalCents } from "@/lib/content"

export type Term = "month" | "quarter" | "year"
export const isTerm = (v: string): v is Term => Object.hasOwn(TABLE, v)
export const daysOf = (term: Term): number => TABLE[term][1]

export type Space = { id: number; price: number; district: string; size: string; listed: boolean }
export const SPACES = new Map<number, Space>(
  Object.entries(PLOTS).map(([id, [price, district, size, listed]]) => [Number(id), { id: Number(id), price, district, size, listed: listed === 1 }]),
)
/** Total for the whole term, in US cents. */
export const total = (space: Space, term: Term): number => totalCents(space.price, term)
