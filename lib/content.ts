// The page text and price tables, with their types. The browser reads the same file.
// @ts-ignore plain script
import * as raw from "../public/js/content.js"

export type Card = { t: string; b: string; s?: string; a?: string }
export type Block = { cards?: Card[]; steps?: Card[]; rows?: [string, string][]; list?: string[]; note?: string; status?: string[]; code?: string; p?: string }
export type Page = { title: string; h1: string; lead: string; note: string; sections: { h: string; p: string; blocks: Block[] }[] }
const content = raw as unknown as {
  PAGES: Record<string, Page>
  PICS: Record<string, [string, string][]>
  PLOTS: Record<string, [number, string, string, number]>
  TERMS: Record<string, [number, number, number]>
  totalCents: (price: number, term: string) => number
  titleOf: (id: string) => string
  pathOf: (id: string) => string
  idOf: (path: string) => string
}
export const { PAGES, PICS, PLOTS, TERMS, totalCents, titleOf, pathOf, idOf } = content
